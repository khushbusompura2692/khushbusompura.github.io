import { experience } from "../data/site"
import { Section } from "./layout/Section"
import { RevealGroup, RevealItem } from "./ui/Reveal"

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Professional experience"
      title="Eleven years from hands-on iOS to Development Head."
      description="A career timeline drawn from verified roles. Leadership appointments are marked so hiring managers can see where delivery ownership sat."
    >
      <RevealGroup as="ol" className="relative mx-auto max-w-3xl">
        <span
          className="absolute top-1 bottom-1 left-[5px] w-px bg-[#ddd4c8] sm:left-[7px]"
          aria-hidden="true"
        />
        {experience.map((job) => (
          <RevealItem
            as="li"
            key={`${job.role}-${job.company}-${job.period}`}
            className="relative mb-10 pl-8 last:mb-0 sm:pl-11"
          >
            <span
              className={`absolute top-1.5 left-0 h-2.5 w-2.5 sm:h-4 sm:w-4 ${
                job.leadership
                  ? "bg-[#6b5478]"
                  : "border border-[#6b5478] bg-[#f4f0ea]"
              }`}
              aria-hidden="true"
            />
            <article
              className={`border p-5 sm:p-6 ${
                job.leadership
                  ? "border-[#6b5478]/35 bg-[#efe8f2]/60"
                  : "border-[#ddd4c8] bg-[#faf7f2]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] tracking-[0.16em] text-[#6b5478] uppercase">
                  {job.period}
                </p>
                {job.leadership ? (
                  <span className="bg-[#6b5478] px-2 py-0.5 text-[10px] tracking-[0.14em] text-[#faf7f2] uppercase">
                    {job.level}
                  </span>
                ) : (
                  <span className="border border-[#ddd4c8] px-2 py-0.5 text-[10px] tracking-[0.14em] text-[#6b645c] uppercase">
                    {job.level}
                  </span>
                )}
              </div>
              <h3 className="font-display mt-3 text-2xl font-medium tracking-tight text-[#1c1917]">
                {job.role}
              </h3>
              <p className="mt-1 text-sm text-[#4a453f]">
                {job.company} · {job.location}
              </p>

              <div className="mt-5 grid gap-5 text-sm leading-relaxed text-[#4a453f]">
                <Block title="Role" items={job.responsibilities} />
                <Block title="Technical contributions" items={job.technical} />
                {job.leadershipPoints.length > 0 ? (
                  <Block title="Leadership" items={job.leadershipPoints} />
                ) : null}
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-[11px] tracking-[0.08em] text-[#6b645c] uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}

function Block({ title, items }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6b5478] uppercase">
        {title}
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
