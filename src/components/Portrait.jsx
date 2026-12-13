import { site } from "../data/site"

const portraitModules = import.meta.glob("../assets/portrait.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
})

const portraitSrc = Object.values(portraitModules)[0]

export function Portrait() {
  return (
    <figure className="relative">
      <div className="mx-auto aspect-square w-full overflow-hidden rounded-full border border-[#ddd4c8] bg-[#efe8f2]">
        <div className="relative h-full w-full overflow-hidden rounded-full">
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={`Professional portrait of ${site.name}`}
              className="h-full w-full object-cover object-[center_35%]"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-[linear-gradient(165deg,#e7dfe8_0%,#f4f0ea_48%,#d8c9c0_100%)] p-7 sm:p-8">
              <p className="text-[11px] tracking-[0.22em] text-[#6b5478] uppercase">
                Engineering leadership
              </p>
              <div>
                <p className="font-display text-[5.5rem] leading-none font-medium tracking-tight text-[#1c1917]/90 sm:text-8xl">
                  {site.initials}
                </p>
                <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-[#4a453f]">
                  {site.name}
                  <span className="mt-1 block text-[#6b645c]">
                    Development Head · TPots
                  </span>
                </p>
              </div>
            </div>
          )}
          <div
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#1c1917]/10"
            aria-hidden="true"
          />
        </div>
      </div>
      <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-[#ddd4c8] pt-3 text-sm text-[#6b645c]">
        <span>{site.name}</span>
        <span className="text-right">{site.location}</span>
      </figcaption>
    </figure>
  )
}
