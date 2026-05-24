"use client"

import { useState, useEffect, FormEvent } from "react"
import { Pencil, Trash2, Plus, LogOut, Mail, FileText, X } from "lucide-react"

type Project = {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  github: string
}

type Message = {
  name: string
  email: string
  message: string
  timestamp: string
}

const PASSWORD = "admin123"

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState("")
  const [tab, setTab] = useState<"projects" | "messages">("projects")

  const [projects, setProjects] = useState<Project[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [editing, setEditing] = useState<Project | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: "", description: "", image: "", tags: "", link: "", github: "" })

  useEffect(() => {
    if (!authed) return
    fetch("/api/projects").then((r) => r.json()).then(setProjects)
    fetch("/api/messages").then((r) => r.json()).then(setMessages)
  }, [authed])

  const login = () => {
    if (password === PASSWORD) setAuthed(true)
  }

  const resetForm = () => {
    setForm({ title: "", description: "", image: "", tags: "", link: "", github: "" })
    setEditing(null)
    setShowForm(false)
  }

  const openEdit = (p: Project) => {
    setForm({
      title: p.title,
      description: p.description,
      image: p.image,
      tags: p.tags.join(", "),
      link: p.link,
      github: p.github,
    })
    setEditing(p)
    setShowForm(true)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    }

    if (editing) {
      await fetch("/api/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, id: editing.id }),
      })
    } else {
      await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    }

    resetForm()
    const res = await fetch("/api/projects")
    setProjects(await res.json())
  }

  const deleteProject = async (id: number) => {
    if (!confirm("Delete this project?")) return
    await fetch("/api/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    const res = await fetch("/api/projects")
    setProjects(await res.json())
  }

  if (!authed) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[var(--bg-primary)] p-6">
        <div className="w-full max-w-sm p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
          <h1 className="text-xl font-bold mb-6">Admin Login</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            placeholder="Enter password"
            className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] mb-4 focus:outline-none focus:border-[var(--color-accent)]"
          />
          <button
            onClick={login}
            className="w-full px-4 py-3 rounded-xl bg-[var(--color-accent)] text-white font-medium hover:bg-[var(--color-accent-dark)] transition-colors"
          >
            Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-primary)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTab("projects")}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                tab === "projects" ? "bg-[var(--color-accent)] text-white" : "hover:bg-[var(--bg-tertiary)]"
              }`}
            >
              <FileText size={14} className="inline mr-1.5" />
              Projects
            </button>
            <button
              onClick={() => setTab("messages")}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                tab === "messages" ? "bg-[var(--color-accent)] text-white" : "hover:bg-[var(--bg-tertiary)]"
              }`}
            >
              <Mail size={14} className="inline mr-1.5" />
              Messages
            </button>
            <button
              onClick={() => setAuthed(false)}
              className="p-2 rounded-full hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {tab === "projects" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Manage Projects</h2>
              <button
                onClick={() => { resetForm(); setShowForm(true) }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-[var(--color-accent-dark)] transition-colors"
              >
                <Plus size={14} />
                Add Project
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmit} className="mb-8 p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{editing ? "Edit Project" : "New Project"}</h3>
                  <button type="button" onClick={resetForm} className="p-1 rounded-full hover:bg-[var(--bg-tertiary)]">
                    <X size={16} />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Project title"
                    className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    required
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="Image URL"
                    className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    value={form.tags}
                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    placeholder="Tags (comma separated)"
                    className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    value={form.link}
                    onChange={(e) => setForm({ ...form, link: e.target.value })}
                    placeholder="Live link URL"
                    className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus:border-[var(--color-accent)]"
                  />
                  <input
                    value={form.github}
                    onChange={(e) => setForm({ ...form, github: e.target.value })}
                    placeholder="GitHub URL"
                    className="px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus:border-[var(--color-accent)]"
                  />
                  <div className="sm:col-span-2">
                    <textarea
                      required
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Project description"
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus:border-[var(--color-accent)] resize-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 px-6 py-2.5 rounded-full bg-[var(--color-accent)] text-white font-medium hover:bg-[var(--color-accent-dark)] transition-colors"
                >
                  {editing ? "Update" : "Create"}
                </button>
              </form>
            )}

            <div className="space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]"
                >
                  <img src={p.image} alt={p.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{p.title}</p>
                    <p className="text-sm text-[var(--text-tertiary)] truncate">{p.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => openEdit(p)}
                      className="w-8 h-8 rounded-full border border-[var(--border-color)] flex items-center justify-center hover:bg-[var(--bg-tertiary)] transition-colors"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => deleteProject(p.id)}
                      className="w-8 h-8 rounded-full border border-red-200 text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && (
                <p className="text-center text-[var(--text-tertiary)] py-12">No projects yet.</p>
              )}
            </div>
          </>
        )}

        {tab === "messages" && (
          <>
            <h2 className="text-2xl font-bold mb-6">Messages</h2>
            <div className="space-y-3">
              {messages.map((m, i) => (
                <div key={i} className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-semibold">{m.name}</span>
                      <span className="text-sm text-[var(--text-tertiary)] ml-3">{m.email}</span>
                    </div>
                    <span className="text-xs text-[var(--text-tertiary)]">
                      {new Date(m.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{m.message}</p>
                </div>
              ))}
              {messages.length === 0 && (
                <p className="text-center text-[var(--text-tertiary)] py-12">No messages yet.</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
