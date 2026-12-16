import { ArrowRight, Download } from "lucide-react"
import { education, heroCredentials, site } from "../data/site"
import { Button } from "./ui/Button"
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal"
import { Portrait } from "./Portrait"

export function Hero() {
  const resumeHref = `${import.meta.env.BASE_URL}${site.resumePath}`

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="px-5 pt-24 pb-12 sm:px-8 lg:px-10 lg:pt-24 lg:pb-16"
    >
      <RevealGroup className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <div>
          <RevealItem>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6b5478] uppercase">
              {site.title}
            </p>
          </RevealItem>
          <RevealItem>
            <h1
              id="hero-title"
              className="font-display mt-4 max-w-xl text-[2.35rem] leading-[1.12] font-medium tracking-tight text-[#1c1917] sm:text-[2.75rem] lg:text-[3.15rem]"
            >
              {site.headline}
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4a453f] sm:text-lg">
              {site.summary}
            </p>
          </RevealItem>

          <RevealItem>
              <dl className="mt-6 grid grid-cols-2 gap-px border border-[#ddd4c8] bg-[#ddd4c8] lg:grid-cols-4">
              {heroCredentials.map((item) => (
                <div key={item.label} className="bg-[#f4f0ea] px-3 py-4 sm:px-4">
                  <dt className="font-display text-xl font-medium text-[#1c1917]">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-[11px] leading-snug tracking-[0.08em] text-[#6b645c] uppercase">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </RevealItem>

          <RevealItem>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={resumeHref} variant="secondary" download>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Button>
              <Button href={site.social.linkedin} variant="ghost" className="!px-3">
                LinkedIn Profile
              </Button>
            </div>
          </RevealItem>

          <RevealItem>
            <p className="mt-6 text-sm text-[#6b645c]">
              {education.degree}
              <span className="mt-0.5 block">
                {education.school} · {education.years}
              </span>
            </p>
          </RevealItem>
        </div>

        <RevealItem className="mx-auto w-full max-w-[330px] lg:ml-auto lg:mt-8 lg:self-start">
          <Portrait />
        </RevealItem>
      </RevealGroup>
    </section>
  )
}

export function HeroRule() {
  return (
    <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
      <p className="border-y border-[#ddd4c8] py-3 text-center text-[11px] tracking-[0.2em] text-[#6b645c] uppercase">
        {site.availability}
      </p>
    </Reveal>
  )
}
