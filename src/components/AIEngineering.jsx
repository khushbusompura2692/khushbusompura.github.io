import { motion } from "framer-motion"
import { aiEngineering } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Section } from "./layout/Section"

export function AIEngineering() {
  return (
    <Section
      id="ai"
      eyebrow={aiEngineering.eyebrow}
      title={aiEngineering.title}
      description={aiEngineering.intro}
    >
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {aiEngineering.stack.map((item) => (
          <motion.li
            key={item.name}
            variants={fadeUp}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
          >
            <p className="font-medium text-white">{item.name}</p>
            <p className="mt-1 text-sm text-slate-500">{item.role}</p>
          </motion.li>
        ))}
      </motion.ul>

      <motion.ol
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid gap-4 md:grid-cols-2"
      >
        {aiEngineering.steps.map((step) => (
          <motion.li
            key={step.n}
            variants={fadeUp}
            className="rounded-3xl border border-violet-400/15 bg-gradient-to-br from-violet-500/10 to-transparent p-6"
          >
            <p className="font-mono text-xs text-violet-300">{step.n}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  )
}
