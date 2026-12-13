import { motion } from "framer-motion"
import { fadeUp, viewport } from "../../lib/motion"

export function Section({ id, eyebrow, title, description, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative scroll-mt-28 border-t border-white/5 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.header
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
        >
          {eyebrow ? (
            <p className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-violet-300/80 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-title`}
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]"
          >
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
              {description}
            </p>
          ) : null}
        </motion.header>
        {children}
      </div>
    </section>
  )
}
