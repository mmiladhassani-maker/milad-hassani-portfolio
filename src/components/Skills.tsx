"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    title: "Design",
    skills: ["Figma", "UI/UX Design", "Responsive Design", "Prototyping"],
  },
  {
    title: "Tools",
    skills: ["Git", "Docker", "Vercel", "AWS", "CI/CD"],
  },
]

function SkillBar({ name, index }: { name: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.8"] })
  const width: MotionValue<string> = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${70 + Math.random() * 25}%`]
  )

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-[var(--text-secondary)]">{name}</span>
      </div>
      <div className="h-2 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
        <motion.div
          style={{ width }}
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent-dark)] to-[var(--color-accent)]"
          transition={{ duration: 1, delay: index * 0.1, ease: [0.32, 0.72, 0, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--color-accent)] mb-6">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            Skills & <span className="text-[var(--color-accent)]">Tools</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.12,
                ease: [0.32, 0.72, 0, 1],
              }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_var(--shadow-color)]"
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="font-semibold text-sm tracking-widest uppercase text-[var(--color-accent)] mb-5"
              >
                {cat.title}
              </motion.h3>
              <div className="space-y-3">
                {cat.skills.map((skill, j) => (
                  <SkillBar key={skill} name={skill} index={j} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
