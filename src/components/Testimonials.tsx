"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, Lumina Studio",
    content:
      "Milad transformed our vision into a stunning website that exceeded every expectation. His attention to detail and technical skill is remarkable.",
    rating: 5,
  },
  {
    name: "James Okonkwo",
    role: "Founder, TechFlow",
    content:
      "Working with Milad was seamless. He understood exactly what we needed and delivered ahead of schedule. The results speak for themselves.",
    rating: 5,
  },
  {
    name: "Elena Voss",
    role: "Creative Director, Nordik",
    content:
      "The best decision we made was hiring Milad. Our website went from outdated to award-worthy. He's truly a talented developer.",
    rating: 5,
  },
]

const doubled = [...testimonials, ...testimonials]

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end start"] })
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"])

  return (
    <section id="testimonials" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="text-center"
        >
          <span className="inline-flex px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--color-accent)] mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            What <span className="text-[var(--color-accent)]">Clients</span> Say
          </h2>
        </motion.div>
      </div>

      <div ref={trackRef} className="relative">
        <motion.div style={{ x }} className="flex gap-6 w-max">
          {doubled.map((t, i) => (
            <motion.div
              key={`${t.name}-${i}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % testimonials.length) * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="w-[350px] p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] shrink-0 transition-shadow duration-300 hover:shadow-[0_16px_48px_-12px_var(--shadow-color)]"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <motion.span
                    key={j}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + j * 0.1 }}
                  >
                    <Star size={14} fill="currentColor" className="text-[var(--color-accent)]" />
                  </motion.span>
                ))}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                &ldquo;{t.content}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
