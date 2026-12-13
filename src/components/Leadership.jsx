import { leadership } from "../data/site"
import { Section } from "./layout/Section"
import { RevealGroup, RevealItem } from "./ui/Reveal"

export function Leadership() {
  return (
    <Section
      id="leadership"
      eyebrow={leadership.eyebrow}
      title={leadership.title}
      description={leadership.intro}
    >
      <RevealGroup className="grid gap-px border border-[#ddd4c8] bg-[#ddd4c8] sm:grid-cols-2 lg:grid-cols-3">
        {leadership.pillars.map((item, index) => (
          <RevealItem
            as="article"
            key={item.title}
            className="bg-[#f4f0ea] p-6 transition-colors duration-200 hover:bg-[#faf7f2] sm:p-7"
          >
            <p className="text-[11px] tracking-[0.18em] text-[#6b5478] uppercase">
              0{index + 1}
            </p>
            <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-[#1c1917]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4a453f]">{item.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}
