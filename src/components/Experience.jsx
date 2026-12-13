import { motion } from "framer-motion"
import { experience } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Section } from "./layout/Section"

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="03 / Career timeline"
      title="11+ years from hands-on iOS to Development Head."
      description="A vertical view of roles spanning native development, team leadership, and current technical leadership at TPots."
    >
      <motion.ol
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative mx-auto max-w-3xl"
      >
        <span
          className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-violet-400/70 via-white/10 to-transparent sm:left-[11px]"
          aria-hidden="true"
        />
        {experience.map((job) => (
          <motion.li
            key={`${job.role}-${job.company}-${job.period}`}
            variants={fadeUp}
            className="relative mb-8 pl-8 last:mb-0 sm:pl-12"
          >
            <span
              className="absolute top-2 left-0 h-4 w-4 rounded-full border-2 border-violet-300 bg-[#07070d] shadow-[0_0_16px_rgba(167,139,250,0.65)] sm:h-6 sm:w-6 sm:border-[3px]"
              aria-hidden="true"
            />
            <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs tracking-wide text-violet-300 uppercase">
                  {job.period}
                </p>
                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-2.5 py-0.5 text-[11px] text-violet-200">
                  {job.level}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-semibold text-white">{job.role}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {job.company} · {job.location}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  )
}
