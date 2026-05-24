import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import ExcelJS from "exceljs"

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "data")
  : path.join(process.cwd(), "data")

const COL_WIDTHS = [25, 32, 55, 22]
const HEADERS = ["Name", "Email", "Message", "Date"]

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

async function saveToExcel(entry: { name: string; email: string; message: string; timestamp: string }) {
  try {
    const xlsxPath = path.join(DATA_DIR, "messages.xlsx")

    if (!fs.existsSync(xlsxPath)) {
      const wb = new ExcelJS.Workbook()
      const ws = wb.addWorksheet("Messages")
      ws.columns = HEADERS.map((h, i) => ({ header: h, key: h, width: COL_WIDTHS[i] }))
      const hr = ws.getRow(1)
      hr.eachCell((c) => {
        c.font = { name: "Calibri", bold: true, color: { argb: "FFFFFFFF" }, size: 11 }
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD97706" } }
        c.alignment = { horizontal: "center", vertical: "middle" }
        c.border = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } }
      })
      hr.height = 28
      const row = ws.addRow([entry.name, entry.email, entry.message, formatDate(entry.timestamp)])
      styleRow(row, entry.message)
      ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: ws.rowCount, column: 4 } }
      await wb.xlsx.writeFile(xlsxPath)
      return
    }

    const wb = await new ExcelJS.Workbook().xlsx.readFile(xlsxPath)
    let ws = wb.getWorksheet("Messages")
    if (!ws) {
      ws = wb.addWorksheet("Messages")
      ws.columns = HEADERS.map((h, i) => ({ header: h, key: h, width: COL_WIDTHS[i] }))
      const hr = ws.getRow(1)
      hr.eachCell((c) => {
        c.font = { name: "Calibri", bold: true, color: { argb: "FFFFFFFF" }, size: 11 }
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD97706" } }
        c.alignment = { horizontal: "center", vertical: "middle" }
        c.border = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } }
      })
      hr.height = 28
    }
    const row = ws.addRow([entry.name, entry.email, entry.message, formatDate(entry.timestamp)])
    styleRow(row, entry.message)
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: ws.rowCount, column: 4 } }
    await wb.xlsx.writeFile(xlsxPath)
  } catch {
    console.warn("Excel save skipped (read-only or locked)")
  }
}

function styleRow(row: ExcelJS.Row, message: string) {
  row.eachCell((c, col) => {
    c.font = { name: "Calibri", size: 11 }
    c.border = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } }
    c.alignment = col === 4 ? { horizontal: "center", vertical: "middle" } : { vertical: "middle", wrapText: true }
  })
  row.height = Math.max(20, Math.ceil(message.length / 50) * 18)
}

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const CHAT_ID = process.env.TELEGRAM_CHAT_ID

async function sendTelegram(entry: { name: string; email: string; message: string; timestamp: string }) {
  if (!BOT_TOKEN || !CHAT_ID) return
  const text = [
    "\u{1F4EC} *New Message from miladhassani.com*",
    "",
    `*Name:* ${entry.name}`,
    `*Email:* ${entry.email}`,
    `*Message:* ${entry.message}`,
    "",
    `*Date:* ${formatDate(entry.timestamp)}`,
  ].join("\n")

  try {
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "Markdown" }),
    })
  } catch {
    console.warn("Telegram notification failed")
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    const timestamp = new Date().toISOString()
    const entry = { name, email, message, timestamp }

    try {
      if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })

      const jsonPath = path.join(DATA_DIR, "messages.json")
      let messages: typeof entry[] = []
      if (fs.existsSync(jsonPath)) messages = JSON.parse(fs.readFileSync(jsonPath, "utf-8"))
      messages.push(entry)
      fs.writeFileSync(jsonPath, JSON.stringify(messages, null, 2))
    } catch {
      console.warn("JSON save skipped (read-only environment)")
    }

    await saveToExcel(entry)
    await sendTelegram(entry)

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    const errMsg = e instanceof Error ? e.message : String(e)
    console.error("Contact API error:", errMsg)
    return NextResponse.json({ error: errMsg }, { status: 500 })
  }
}
