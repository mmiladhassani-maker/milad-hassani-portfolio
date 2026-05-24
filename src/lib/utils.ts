import fs from "fs"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
}

export function readJSON<T>(filename: string): T {
  ensureDir()
  const fp = path.join(DATA_DIR, filename)
  if (!fs.existsSync(fp)) return [] as unknown as T
  return JSON.parse(fs.readFileSync(fp, "utf-8"))
}

export function writeJSON(filename: string, data: unknown) {
  ensureDir()
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2))
}
