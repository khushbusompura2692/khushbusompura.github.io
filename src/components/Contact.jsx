import { Mail } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "./icons"
import { motion } from "framer-motion"
import { site } from "../data/site"
import { fadeUp, stagger, viewport } from "../lib/motion"
import { Section } from "./layout/Section"
import { Button } from "./ui/Button"

export function Contact() {
  const cards = [
    site.email
      ? {
          icon: Mail,
          label: "Email",
          value: site.email,
          href: `mailto:${site.email}`,
          action: "Send a note",
        }
      : {
          icon: Mail,
          label: "Email",
          value: "Prefer a private note? Message me on LinkedIn.",
          href: site.social.linkedin,
          action: "Message on LinkedIn",
        },
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      value: "linkedin.com/in/khushbu-sompura-4874b8b8",
      href: site.social.linkedin,
      action: "Connect",
    },
    {
      icon: GitHubIcon,
      label: "GitHub",
      value: "github.com/khushbu-sompura",
      href: site.social.github,
      action: "View profile",
    },
  ]

  return (
    <Section
      id="contact"
      eyebrow="06 / Get in touch"
      title="Have a senior iOS role, a product to ship, or an AI build in mind?"
      description="I am open to conversations about native iOS engineering, technical leadership, and AI-powered application work."
    >
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="grid gap-4 md:grid-cols-3"
      >
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <motion.li key={card.label} variants={fadeUp}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-2xl bg-violet-500/15 text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs tracking-wide text-slate-500 uppercase">
                  {card.label}
                </p>
                <p className="mt-2 break-all text-sm text-white">{card.value}</p>
                <a
                  href={card.href}
                  className="mt-4 text-sm text-violet-300 hover:text-violet-200"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {card.action} →
                </a>
              </article>
            </motion.li>
          )
        })}
      </motion.ul>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button href={site.social.linkedin}>Hire Me on LinkedIn</Button>
        <Button href={site.social.github} variant="secondary">
          GitHub
        </Button>
      </div>
    </Section>
  )
}
