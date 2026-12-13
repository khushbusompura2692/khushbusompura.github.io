import { Cloud, Cpu, Smartphone, Users } from "lucide-react"
import { motion } from "framer-motion"
import { skillGroups } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Section } from "./layout/Section"

const icons = [Smartphone, Cpu, Cloud, Users]

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 / Technical skills"
      title="Production stack, organized by how the work actually ships."
      description="No fake progress bars — grouped by iOS, AI systems, cloud services, and delivery."
    >
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid gap-4 sm:grid-cols-2"
      >
        {skillGroups.map((group, i) => {
          const Icon = icons[i] ?? Cpu
          return (
            <motion.li
              key={group.title}
              variants={fadeUp}
              className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{group.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          )
        })}
      </motion.ul>
    </Section>
  )
}
