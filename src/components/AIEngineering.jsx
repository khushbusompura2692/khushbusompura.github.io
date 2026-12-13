import { aiEngineering } from "../data/site"
import { Section } from "./layout/Section"
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal"

export function AIEngineering() {
  return (
    <Section
      id="ai"
      eyebrow={aiEngineering.eyebrow}
      title={aiEngineering.title}
      description={aiEngineering.intro}
    >
      <RevealGroup className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {aiEngineering.capabilities.map((item) => (
          <RevealItem as="article" key={item.title} className="border-t border-[#ddd4c8] pt-5">
            <h3 className="font-display text-lg font-medium tracking-tight text-[#1c1917]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4a453f]">{item.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="mt-12 border border-[#ddd4c8]">
        <p className="border-b border-[#ddd4c8] px-5 py-3 text-[11px] tracking-[0.18em] text-[#6b5478] uppercase">
          Application stack
        </p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
          {aiEngineering.stack.map((item) => (
            <li
              key={item.name}
              className="border-t border-[#ddd4c8] px-5 py-4 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <p className="font-medium text-[#1c1917]">{item.name}</p>
              <p className="mt-1 text-sm text-[#6b645c]">{item.role}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
