import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const DATA_DIR = process.env.VERCEL ? path.join("/tmp", "data") : path.join(process.cwd(), "data")
const SOURCE_FILE = path.join(process.cwd(), "data", "projects.json")
const FILE = path.join(DATA_DIR, "projects.json")

type Project = {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  github: string
}

function readProjects(): Project[] {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
  if (!fs.existsSync(FILE) && fs.existsSync(SOURCE_FILE)) {
    fs.copyFileSync(SOURCE_FILE, FILE)
  }
  if (!fs.existsSync(FILE)) return []
  return JSON.parse(fs.readFileSync(FILE, "utf-8"))
}

function writeProjects(projects: Project[]) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(FILE, JSON.stringify(projects, null, 2))
}

export async function GET() {
  const projects = readProjects()
  return NextResponse.json(projects)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const projects = readProjects()
    const maxId = projects.length > 0 ? Math.max(...projects.map((p) => p.id)) : 0
    const project: Project = { id: maxId + 1, ...body }
    projects.push(project)
    writeProjects(projects)
    return NextResponse.json(project)
  } catch {
    return NextResponse.json({ error: "Failed to create" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body: Project = await req.json()
    const projects = readProjects()
    const index = projects.findIndex((p) => p.id === body.id)
    if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 })
    projects[index] = body
    writeProjects(projects)
    return NextResponse.json(body)
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json()
    const projects = readProjects()
    const filtered = projects.filter((p) => p.id !== id)
    writeProjects(filtered)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 })
  }
}
