import { motion } from "framer-motion"
import { ArrowRight, Download } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "./icons"
import { education, heroProfile, site, techPills } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Button } from "./ui/Button"

function JsonPane() {
  const lines = heroProfile.json.split("\n")

  return (
    <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101018]/80 p-4 shadow-[0_20px_80px_rgba(76,29,149,0.18)] backdrop-blur-md sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="truncate font-mono">{heroProfile.filename}</p>
      </div>
      <pre className="max-h-[280px] overflow-auto font-mono text-[11px] leading-5 text-violet-200/90 sm:text-xs sm:leading-6">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {colorize(line)}
          </span>
        ))}
      </pre>
      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        <div className="rounded-2xl bg-white/5 px-2 py-3 text-center">
          <dt className="font-display text-lg font-semibold text-white sm:text-xl">11+</dt>
          <dd className="mt-1 text-[10px] tracking-wide text-slate-400 uppercase">
            Years experience
          </dd>
        </div>
        <div className="rounded-2xl bg-white/5 px-2 py-3 text-center">
          <dt className="font-display text-lg font-semibold text-white sm:text-xl">iOS</dt>
          <dd className="mt-1 text-[10px] tracking-wide text-slate-400 uppercase">
            Native products
          </dd>
        </div>
        <div className="rounded-2xl bg-white/5 px-2 py-3 text-center">
          <dt className="font-display text-lg font-semibold text-white sm:text-xl">AI</dt>
          <dd className="mt-1 text-[10px] tracking-wide text-slate-400 uppercase">
            Applied systems
          </dd>
        </div>
      </dl>
    </aside>
  )
}

function colorize(line) {
  if (line.includes(":")) {
    const idx = line.indexOf(":")
    const key = line.slice(0, idx)
    const rest = line.slice(idx)
    return (
      <>
        <span className="text-sky-300">{key}</span>
        <span className="text-slate-400">{rest}</span>
      </>
    )
  }
  return <span className="text-slate-500">{line}</span>
}

export function Hero() {
  const resumeHref = `${import.meta.env.BASE_URL}${site.resumePath}`

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-36 lg:pb-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_64%)]"
        aria-hidden="true"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-[11px] tracking-wide text-violet-200 uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {site.availability}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-violet-300/80 uppercase"
          >
            {site.title} · 11+ years experience
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="font-display mt-3 max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
          >
            {site.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
          >
            {site.summary}
          </motion.p>

          <motion.ul
            variants={fadeUp}
            className="mt-6 flex flex-wrap gap-2"
          >
            {techPills.slice(0, 8).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
              >
                {tech}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects">
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={resumeHref} variant="secondary" download>
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </Button>
            <div className="ml-1 flex items-center gap-2">
              <a
                href={site.social.github}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 hover:text-white"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={site.social.linkedin}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 hover:text-white"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-6 text-xs text-slate-500">
            {education.degree} · {education.school}
          </motion.p>
        </div>
        <motion.div variants={fadeUp}>
          <JsonPane />
        </motion.div>
      </motion.div>
    </section>
  )
}
