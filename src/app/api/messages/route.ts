import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const DATA_DIR = process.env.VERCEL ? path.join("/tmp", "data") : path.join(process.cwd(), "data")
const FILE = path.join(DATA_DIR, "messages.json")

export async function GET() {
  if (!fs.existsSync(FILE)) return NextResponse.json([])
  const data = JSON.parse(fs.readFileSync(FILE, "utf-8"))
  return NextResponse.json(data)
}
