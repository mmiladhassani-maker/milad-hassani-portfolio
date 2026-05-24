"use client"

import { useState, FormEvent } from "react"
import { motion } from "framer-motion"
import { Send, Check, Loader2 } from "lucide-react"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [focused, setFocused] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error()

      setStatus("success")
      setForm({ name: "", email: "", message: "" })
      setFocused(null)
      setTimeout(() => setStatus("idle"), 4000)
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 3000)
    }
  }

  const fields = [
    { key: "name", label: "Name", type: "text", placeholder: "Your name" },
    { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
  ] as const

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--color-accent)] mb-6"
          >
            Contact
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            Let&apos;s{" "}
            <span className="text-[var(--color-accent)]">Work Together</span>
          </h2>
          <p className="text-[var(--text-secondary)] mt-4 max-w-lg mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Send me a
            message and let&apos;s create something great.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          className="space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            {fields.map(({ key, label, type, placeholder }) => (
              <motion.div
                key={key}
                className="relative"
                whileTap={{ scale: 0.99 }}
              >
                <motion.label
                  htmlFor={key}
                  animate={{
                    y: focused === key || form[key] ? -28 : 0,
                    scale: focused === key || form[key] ? 0.85 : 1,
                    color: focused === key ? "var(--color-accent)" : "var(--text-tertiary)",
                  }}
                  transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                  className="absolute left-4 top-3.5 text-sm pointer-events-none origin-left"
                >
                  {label}
                </motion.label>
                <input
                  id={key}
                  type={type}
                  required
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  onFocus={() => setFocused(key)}
                  onBlur={() => setFocused(null)}
                  placeholder={focused === key ? placeholder : ""}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all duration-200"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="relative"
            whileTap={{ scale: 0.99 }}
          >
            <motion.label
              htmlFor="message"
              animate={{
                y: focused === "message" || form.message ? -28 : 0,
                scale: focused === "message" || form.message ? 0.85 : 1,
                color: focused === "message" ? "var(--color-accent)" : "var(--text-tertiary)",
              }}
              transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="absolute left-4 top-3.5 text-sm pointer-events-none origin-left"
            >
              Message
            </motion.label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              placeholder={focused === "message" ? "Tell me about your project..." : ""}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/20 transition-all duration-200 resize-none"
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={status === "loading" || status === "success"}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-white font-medium hover:bg-[var(--color-accent-dark)] transition-colors duration-300 disabled:opacity-70"
          >
            {status === "loading" && <Loader2 size={16} className="animate-spin" />}
            {status === "success" && <Check size={16} />}
            {status === "error" && "Failed. Try again."}
            {status === "idle" && (
              <>
                Send Message
                <motion.span
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20"
                  whileHover={{ x: 3, y: -2 }}
                >
                  <Send size={14} />
                </motion.span>
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
