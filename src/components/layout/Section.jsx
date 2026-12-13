import { Reveal } from "../ui/Reveal"

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  align = "left",
}) {
  const centered = align === "center"

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative scroll-mt-24 border-t border-[#ddd4c8] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal
          className={`mb-12 max-w-3xl lg:mb-16 ${centered ? "mx-auto text-center" : ""}`}
        >
          {eyebrow ? (
            <p className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-[#6b5478] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-title`}
            className="font-display text-3xl font-medium tracking-tight text-[#1c1917] sm:text-4xl lg:text-[2.55rem] lg:leading-[1.18]"
          >
            {title}
          </h2>
          {description ? (
            <p
              className={`mt-4 text-base leading-relaxed text-[#4a453f] sm:text-[17px] ${
                centered ? "mx-auto max-w-2xl" : "max-w-2xl"
              }`}
            >
              {description}
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
