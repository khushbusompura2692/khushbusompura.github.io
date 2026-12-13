import { motion } from "framer-motion"
import { projects } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Section } from "./layout/Section"
import { ProjectPreview } from "./ProjectPreview"

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04 / Featured work"
      title="Selected product surfaces I have built and shipped."
      description="Descriptions stay faithful to the work: platforms, architecture, and problem space — without invented metrics."
    >
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid gap-5 md:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.li key={project.id} variants={fadeUp}>
            <article className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
              <ProjectPreview type={project.preview} name={project.name} />
              <p className="mt-4 text-[11px] tracking-[0.16em] text-violet-300 uppercase">
                {project.category}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
