import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import ExcelJS from "exceljs"

const DATA_DIR = path.join(process.cwd(), "data")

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
}

function styleRow(row: ExcelJS.Row, message: string) {
  row.eachCell((c, col) => {
    c.font = { name: "Calibri", size: 11 }
    c.border = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } }
    c.alignment = col === 4 ? { horizontal: "center", vertical: "middle" } : { vertical: "middle", wrapText: true }
  })
  row.height = Math.max(20, Math.ceil(message.length / 50) * 18)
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

    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })

    const jsonPath = path.join(DATA_DIR, "messages.json")
    let messages: typeof entry[] = []
    if (fs.existsSync(jsonPath)) messages = JSON.parse(fs.readFileSync(jsonPath, "utf-8"))
    messages.push(entry)
    fs.writeFileSync(jsonPath, JSON.stringify(messages, null, 2))

    await saveToExcel(entry)

    return NextResponse.json({ success: true })
  } catch (e: unknown) {
    const errMsg = e instanceof Error ? e.message : String(e)
    console.error("Contact API error:", errMsg)
    return NextResponse.json({ error: errMsg }, { status: 500 })
  }
}
