import { useEffect, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { navLinks, site } from "../../data/site"
import { Button } from "../ui/Button"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const resumeHref = `${import.meta.env.BASE_URL}${site.resumePath}`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 pl-3 pr-2 shadow-lg backdrop-blur-xl transition sm:px-4 ${
          scrolled
            ? "border-white/10 bg-[#0b0b14]/85"
            : "border-white/8 bg-[#0b0b14]/70"
        }`}
      >
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-600 text-xs font-semibold text-white">
            {site.initials}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold text-white">
              {site.name}
            </span>
            <span className="hidden truncate text-[11px] text-slate-400 sm:block">
              iOS · Leadership · AI
            </span>
          </span>
        </a>

        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-[13px] text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={resumeHref}
            variant="secondary"
            download
            className="hidden !px-3 !py-1.5 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CV
          </Button>
          <Button href="#contact" className="hidden !px-4 !py-1.5 sm:inline-flex">
            Hire Me
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-[#0b0b14]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl px-4 py-3 text-sm text-slate-200 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <Button
                href={resumeHref}
                variant="secondary"
                download
                className="flex-1"
                onClick={() => setOpen(false)}
              >
                Download CV
              </Button>
              <Button
                href="#contact"
                className="flex-1"
                onClick={() => setOpen(false)}
              >
                Hire Me
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
