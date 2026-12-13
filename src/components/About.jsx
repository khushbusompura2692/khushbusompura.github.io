import { motion } from "framer-motion"
import { about } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Section } from "./layout/Section"

export function About() {
  return (
    <Section
      id="about"
      eyebrow={about.eyebrow}
      title={about.title}
      description={about.paragraphs[0]}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="space-y-4 text-base leading-relaxed text-slate-400"
        >
          {about.paragraphs.slice(1).map((p) => (
            <motion.p key={p} variants={fadeUp}>
              {p}
            </motion.p>
          ))}
        </motion.div>
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-3 sm:grid-cols-2"
        >
          {about.highlights.map((item) => (
            <motion.li
              key={item.label}
              variants={fadeUp}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="font-display text-2xl font-semibold text-white">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-violet-200">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Section>
  )
}
