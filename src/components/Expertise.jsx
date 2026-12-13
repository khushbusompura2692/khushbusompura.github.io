import { skillGroups } from "../data/site"
import { Section } from "./layout/Section"
import { RevealGroup, RevealItem } from "./ui/Reveal"

export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Core expertise"
      title="A production stack, grouped by how the work ships."
      description="Mobile engineering, applied AI, cloud integrations, and leadership practice — presented as capabilities, not progress bars."
    >
      <RevealGroup className="grid gap-8 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
        {skillGroups.map((group, index) => (
          <RevealItem as="article" key={group.title} className="border-t border-[#ddd4c8] pt-6">
            <p className="text-[11px] tracking-[0.18em] text-[#6b5478] uppercase">
              0{index + 1}
            </p>
            <h3 className="font-display mt-2 text-2xl font-medium tracking-tight text-[#1c1917]">
              {group.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6b645c]">
              {group.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-[#ddd4c8] bg-[#faf7f2] px-3 py-1.5 text-[13px] text-[#1c1917]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}
