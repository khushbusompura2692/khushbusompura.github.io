import { techPills } from "../data/site"

export function TechMarquee() {
  const items = [...techPills, ...techPills]

  return (
    <div
      className="relative overflow-hidden border-y border-white/5 bg-[#0a0a12]/80 py-3"
      aria-label="Technologies"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#07070d] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#07070d] to-transparent" />
      <ul className="animate-marquee flex w-max gap-8 pr-8 motion-reduce:animate-none">
        {items.map((item, i) => (
          <li
            key={`${item}-${i}`}
            className="flex items-center gap-2 text-sm text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
