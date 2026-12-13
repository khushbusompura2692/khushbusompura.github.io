import { useEffect, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { navLinks, site } from "../../data/site"
import { Button } from "../ui/Button"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const resumeHref = `${import.meta.env.BASE_URL}${site.resumePath}`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-[#ddd4c8] bg-[#f4f0ea]/92 backdrop-blur-md"
          : "border-transparent bg-[#f4f0ea]/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        <a href="#top" className="min-w-0 leading-tight">
          <span className="block truncate font-display text-[17px] font-medium tracking-tight text-[#1c1917]">
            {site.name}
          </span>
          <span className="hidden truncate text-[11px] tracking-[0.12em] text-[#6b645c] uppercase sm:block">
            iOS · Leadership · AI
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2.5 py-1.5 text-[13px] text-[#4a453f] transition-colors hover:text-[#6b5478]"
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
            className="hidden !px-3.5 !py-2 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#1c1917]/15 text-[#1c1917] lg:hidden"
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
          className="border-t border-[#ddd4c8] bg-[#faf7f2] px-5 py-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-[#ddd4c8] py-3 text-sm text-[#1c1917]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              href={resumeHref}
              variant="secondary"
              download
              className="mt-4"
              onClick={() => setOpen(false)}
            >
              Download Resume
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
