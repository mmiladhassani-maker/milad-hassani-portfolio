"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowUpRight, ExternalLink } from "lucide-react"

type Project = {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  github: string
}

function TiltCard({ project, i }: { project: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["-8deg", "8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["8deg", "-8deg"])

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const width = rect.width
    const height = rect.height
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    x.set(mx / width - 0.5)
    y.set(my / height - 0.5)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.32, 0.72, 0, 1] }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] overflow-hidden cursor-pointer"
        whileHover={{ z: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="aspect-[4/3] overflow-hidden relative">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
          />
        </div>
        <motion.div
          className="p-6 relative z-10 bg-[var(--bg-secondary)]"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(20px)" }}
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold">{project.title}</h3>
            <div className="flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  className="w-8 h-8 rounded-full border border-[var(--border-color)] flex items-center justify-center hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
                >
                  <ExternalLink size={14} />
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  className="w-8 h-8 rounded-full border border-[var(--border-color)] flex items-center justify-center hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
                >
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
          <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05, backgroundColor: "var(--color-accent)", color: "white" }}
                className="px-3 py-1 text-xs rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] transition-colors duration-200"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then(setProjects)
  }, [])

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--color-accent)] mb-6">
            My Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            Featured <span className="text-[var(--color-accent)]">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <TiltCard key={project.id} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
