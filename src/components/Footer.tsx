"use client"

import { motion } from "framer-motion"
import { Globe, Mail } from "lucide-react"

const socials = [
  { label: "GitHub", icon: Globe, href: "#" },
  { label: "LinkedIn", icon: Globe, href: "#" },
  { label: "Email", icon: Mail, href: "mailto:M.miladhassani@gmail.com" },
]

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border-t border-[var(--border-color)] py-8 px-6"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-tertiary)]">
          &copy; {new Date().getFullYear()} Milad Hassani. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full border border-[var(--border-color)] flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
            >
              <s.icon size={15} />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.footer>
  )
}
