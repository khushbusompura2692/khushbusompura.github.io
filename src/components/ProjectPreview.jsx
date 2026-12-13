function Chrome({ children, label }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b14]">
      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[10px] text-slate-500">
          {label}
        </span>
      </div>
      <div className="relative h-40 sm:h-44">{children}</div>
    </div>
  )
}

export function ProjectPreview({ type, name }) {
  if (type === "meditation") {
    return (
      <Chrome label="shivyog.app">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(139,92,246,0.35),transparent_55%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-24 w-24 rounded-full border border-violet-300/30" />
          <div className="absolute h-16 w-16 rounded-full border border-violet-200/40" />
          <div className="absolute h-8 w-8 rounded-full bg-violet-400/80" />
        </div>
        <p className="absolute bottom-3 left-4 text-xs text-violet-100/80">
          Session · stillness
        </p>
      </Chrome>
    )
  }

  if (type === "agent") {
    return (
      <Chrome label="rag-agent">
        <div className="flex h-full flex-col justify-end gap-2 p-4">
          <div className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-[11px] text-slate-300">
            Ground this answer in the knowledge base.
          </div>
          <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-violet-500/30 px-3 py-2 text-[11px] text-violet-50">
            Retrieved context → Gemini response
          </div>
        </div>
      </Chrome>
    )
  }

  if (type === "billing") {
    return (
      <Chrome label="subscriptions">
        <div className="grid h-full grid-cols-2 gap-3 p-4">
          {["Monthly", "Annual"].map((plan) => (
            <div
              key={plan}
              className="rounded-2xl border border-white/10 bg-white/5 p-3"
            >
              <p className="text-[10px] text-slate-500">{plan}</p>
              <p className="mt-2 text-sm font-semibold text-white">RevenueCat</p>
              <div className="mt-3 h-6 rounded-full bg-violet-500/40" />
            </div>
          ))}
        </div>
      </Chrome>
    )
  }

  return (
    <Chrome label="media-stream">
      <div className="flex h-full flex-col justify-end bg-gradient-to-t from-black/50 to-transparent p-4">
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 bg-violet-400" />
        </div>
        <p className="text-xs text-white">{name}</p>
        <p className="text-[10px] text-slate-400">Playback · streaming</p>
      </div>
    </Chrome>
  )
}
