import { ArrowUp } from "lucide-react"
import { navLinks, site } from "../../data/site"

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <a href="#top" className="font-display text-lg font-semibold text-white">
            {site.name}
          </a>
          <p className="mt-2 max-w-sm text-sm text-slate-500">{site.title}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="hover:text-white" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="hover:text-white" href={site.social.github}>
                GitHub
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.social.linkedin}>
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl items-center justify-between border-t border-white/5 pt-6 text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1 rounded-full text-slate-400 hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
