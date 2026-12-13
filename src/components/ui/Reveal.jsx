import { motion, useReducedMotion } from "framer-motion"
import { fadeUp, stagger, viewport } from "../../lib/motion"

export function Reveal({
  as = "div",
  variants = fadeUp,
  className,
  children,
  ...props
}) {
  const reduced = useReducedMotion()
  const Component = motion[as] ?? motion.div

  return (
    <Component
      variants={reduced ? undefined : variants}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={viewport}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}

export function RevealGroup({ as = "div", className, children, ...props }) {
  const reduced = useReducedMotion()
  const Component = motion[as] ?? motion.div

  return (
    <Component
      variants={reduced ? undefined : stagger}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={viewport}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}

export function RevealItem({ as = "div", className, children, ...props }) {
  const reduced = useReducedMotion()
  const Component = motion[as] ?? motion.div

  return (
    <Component
      variants={reduced ? undefined : fadeUp}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}
