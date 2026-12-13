import { projects } from "../data/site"
import { Section } from "./layout/Section"
import { ProjectVisual } from "./ProjectVisual"
import { RevealGroup, RevealItem } from "./ui/Reveal"

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="Selected case studies in mobile, media, monetization, and AI."
      description="Each study stays faithful to the work: problem, role, implementation, and technology. Confidential client details are omitted. Results are included only when they can be verified."
    >
      <RevealGroup className="space-y-8">
        {[...projects]
          .sort((a, b) => a.number.localeCompare(b.number))
          .map((project) => (
          <RevealItem as="article" key={project.id} className="border border-[#ddd4c8] bg-[#faf7f2]">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b border-[#ddd4c8] p-5 lg:border-r lg:border-b-0 lg:p-7">
                <p className="text-[11px] tracking-[0.2em] text-[#6b5478] uppercase">
                  {project.number} · {project.category}
                </p>
                <h3 className="font-display mt-3 text-2xl font-medium tracking-tight text-[#1c1917] sm:text-[1.7rem]">
                  {project.name}
                </h3>
                <div className="mt-6">
                  <ProjectVisual type={project.preview} name={project.name} />
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((item) => (
                    <li
                      key={item}
                      className="border border-[#ddd4c8] bg-[#f4f0ea] px-2.5 py-1 text-[12px] text-[#1c1917]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-6 p-5 sm:p-7 sm:grid-cols-2">
                <CaseBlock title="Overview" body={project.overview} />
                <CaseBlock title="Problem" body={project.problem} />
                <CaseBlock title="Role" body={project.role} />
                <CaseBlock title="Technical implementation" body={project.implementation} />
                {project.result ? (
                  <CaseBlock title="Verified delivery" body={project.result} />
                ) : null}
                <div className="sm:col-span-2">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6b5478] uppercase">
                    Engineering challenges
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#4a453f]">
                    {project.challenges.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-[0.55em] h-1 w-1 shrink-0 bg-[#6b5478]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </RevealItem>
          ))}
      </RevealGroup>
    </Section>
  )
}

function CaseBlock({ title, body }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6b5478] uppercase">
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[#4a453f]">{body}</p>
    </div>
  )
}
