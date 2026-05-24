"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"
import { Code, Sparkles, Globe } from "lucide-react"

const highlights = [
  {
    icon: Code,
    title: "Clean Code",
    description: "I write maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Sparkles,
    title: "Pixel-Perfect Design",
    description: "Every detail matters. I craft interfaces that feel premium.",
  },
  {
    icon: Globe,
    title: "Full-Spectrum Dev",
    description: "From frontend to backend, I handle it all end-to-end.",
  },
]

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start center"] })
  const count: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [0, to])
  const rounded: MotionValue<string> = useTransform(count, (v) => Math.round(v).toString())

  return (
    <div ref={ref} className="text-center">
      <motion.span className="text-3xl font-bold text-[var(--color-accent)]">
        {rounded}
      </motion.span>
      <span className="text-3xl font-bold text-[var(--color-accent)]">+</span>
      <p className="text-sm text-[var(--text-tertiary)] mt-1">{label}</p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
        >
          <span className="inline-flex px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--color-accent)] mb-6">
            About Me
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 mt-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              Turning ideas into{" "}
              <span className="text-[var(--color-accent)]">digital reality</span>
            </h2>
            <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                I&apos;m Milad Hassani, a web developer and designer who takes
                projects from zero to launch. I believe great websites are built
                at the intersection of beautiful design and solid engineering.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Every site I build is crafted with intention — from the first
                wireframe to the last deployment. I work closely with my clients
                to understand their vision and bring it to life with modern
                technology and timeless aesthetics.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex gap-8 mt-10"
            >
              <Counter to={25} label="Projects Done" />
              <Counter to={15} label="Happy Clients" />
              <Counter to={3} label="Years Exp" />
            </motion.div>
          </motion.div>

          <div className="space-y-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + i * 0.12,
                  ease: [0.32, 0.72, 0, 1],
                }}
                whileHover={{ x: 6, scale: 1.01 }}
                className="flex items-start gap-4 p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] transition-shadow duration-300 hover:shadow-[0_8px_30px_-8px_var(--shadow-color)]"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  className="w-10 h-10 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center shrink-0"
                >
                  <item.icon size={20} className="text-[var(--color-accent)]" />
                </motion.div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
