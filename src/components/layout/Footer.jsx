import { navLinks, site } from "../../data/site"

export function Footer() {
  const resumeHref = `${import.meta.env.BASE_URL}${site.resumePath}`

  return (
    <footer className="border-t border-[#ddd4c8] bg-[#faf7f2] px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-xl font-medium tracking-tight text-[#1c1917]">
            {site.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#6b645c]">{site.title}</p>
          <p className="mt-1 text-sm text-[#6b645c]">{site.location}</p>
        </div>

        <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6b5478] uppercase">
              Navigate
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#4a453f]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="hover:text-[#6b5478]" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6b5478] uppercase">
              Connect
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#4a453f]">
              <li>
                <a
                  className="hover:text-[#6b5478]"
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="hover:text-[#6b5478]"
                  href={site.social.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a className="hover:text-[#6b5478]" href={resumeHref} download>
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-[#ddd4c8] pt-6 text-xs text-[#6b645c] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a href="#top" className="hover:text-[#6b5478]">
          Back to top
        </a>
      </div>
    </footer>
  )
}
