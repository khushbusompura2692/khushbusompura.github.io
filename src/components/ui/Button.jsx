export function Button({
  href,
  children,
  variant = "primary",
  download,
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070d]"

  const variants = {
    primary:
      "bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.28)] hover:from-violet-400 hover:to-indigo-400",
    secondary:
      "border border-white/10 bg-white/5 text-slate-100 hover:border-violet-400/40 hover:bg-white/10",
    ghost: "text-slate-300 hover:text-white",
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    const external = href.startsWith("http")
    return (
      <a
        href={href}
        className={classes}
        download={download}
        {...(external
          ? { target: "_blank", rel: "noreferrer noopener" }
          : {})}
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
