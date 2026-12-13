import { Download, Mail } from "lucide-react"
import { GitHubIcon, LinkedInIcon } from "./icons"
import { site } from "../data/site"
import { Section } from "./layout/Section"
import { Button } from "./ui/Button"
import { RevealGroup, RevealItem } from "./ui/Reveal"

export function Contact() {
  const resumeHref = `${import.meta.env.BASE_URL}${site.resumePath}`

  const cards = [
    site.email
      ? {
          icon: Mail,
          label: "Email",
          value: site.email,
          href: `mailto:${site.email}`,
        }
      : {
          icon: Mail,
          label: "Email",
          value: "Reach me privately on LinkedIn",
          href: site.social.linkedin,
        },
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      value: "linkedin.com/in/khushbu-sompura-4874b8b8",
      href: site.social.linkedin,
    },
    {
      icon: GitHubIcon,
      label: "GitHub",
      value: "github.com/khushbusompura2692",
      href: site.social.github,
    },
  ]

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="For senior iOS, Tech Lead, and Development Head conversations."
      description="I am open to discussions with technology companies, including international and remote-first organizations."
    >
      <RevealGroup className="grid gap-px border border-[#ddd4c8] bg-[#ddd4c8] md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <RevealItem as="article" key={card.label} className="bg-[#f4f0ea] p-6 sm:p-7">
              <Icon className="h-5 w-5 text-[#6b5478]" aria-hidden="true" />
              <p className="mt-5 text-[11px] tracking-[0.16em] text-[#6b5478] uppercase">
                {card.label}
              </p>
              <a
                href={card.href}
                className="mt-2 block break-all text-sm text-[#1c1917] hover:text-[#6b5478]"
                target="_blank"
                rel="noreferrer noopener"
              >
                {card.value}
              </a>
            </RevealItem>
          )
        })}
      </RevealGroup>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button href={site.social.linkedin}>LinkedIn Profile</Button>
        <Button href={resumeHref} variant="secondary" download>
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Resume
        </Button>
      </div>
    </Section>
  )
}
