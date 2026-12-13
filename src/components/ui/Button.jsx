export function Button({
  href,
  children,
  variant = "primary",
  download,
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b5478] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f0ea]"

  const variants = {
    primary:
      "bg-[#6b5478] text-[#faf7f2] hover:bg-[#56445f]",
    secondary:
      "border border-[#1c1917]/15 bg-transparent text-[#1c1917] hover:border-[#6b5478] hover:text-[#6b5478]",
    ghost: "text-[#4a453f] hover:text-[#6b5478]",
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    const external = href.startsWith("http")
    return (
      <a
        href={href}
        className={classes}
        download={download}
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
