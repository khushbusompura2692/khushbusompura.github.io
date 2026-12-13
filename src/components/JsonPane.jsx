import { heroProfile } from "../data/site"

function highlight(line) {
  const parts = []
  const regex = /("(?:\\.|[^"\\])*")(\s*:)?|([{}\[\],])/g
  let last = 0
  let match
  while ((match = regex.exec(line))) {
    if (match.index > last) {
      parts.push(
        <span key={`${last}-t`} className="text-slate-500">
          {line.slice(last, match.index)}
        </span>,
      )
    }
    if (match[1] && match[2]) {
      parts.push(
        <span key={`${match.index}-k`} className="text-violet-300">
          {match[1]}
        </span>,
      )
      parts.push(
        <span key={`${match.index}-c`} className="text-slate-500">
          {match[2]}
        </span>,
      )
    } else if (match[1]) {
      parts.push(
        <span key={`${match.index}-s`} className="text-sky-200">
          {match[1]}
        </span>,
      )
    } else {
      parts.push(
        <span key={`${match.index}-p`} className="text-slate-500">
          {match[0]}
        </span>,
      )
    }
    last = match.index + match[0].length
  }
  if (last < line.length) {
    parts.push(
      <span key={`${last}-end`} className="text-slate-500">
        {line.slice(last)}
      </span>,
    )
  }
  return parts
}

export function JsonPane() {
  const lines = heroProfile.json.split("\n")

  return (
    <aside className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101018]/85 p-4 shadow-[0_20px_80px_rgba(76,29,149,0.18)] backdrop-blur-md sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="truncate font-mono">{heroProfile.filename}</p>
      </div>
      <pre className="overflow-x-auto font-mono text-[11px] leading-6 whitespace-pre text-slate-300 sm:text-xs">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {highlight(line)}
          </span>
        ))}
      </pre>
      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        <div className="rounded-2xl bg-white/5 px-2 py-3 text-center">
          <dt className="font-display text-lg font-semibold text-white sm:text-xl">11+</dt>
          <dd className="mt-1 text-[10px] tracking-wide text-slate-400 uppercase">
            Years experience
          </dd>
        </div>
        <div className="rounded-2xl bg-white/5 px-2 py-3 text-center">
          <dt className="font-display text-lg font-semibold text-white sm:text-xl">iOS</dt>
          <dd className="mt-1 text-[10px] tracking-wide text-slate-400 uppercase">
            Native products
          </dd>
        </div>
        <div className="rounded-2xl bg-white/5 px-2 py-3 text-center">
          <dt className="font-display text-lg font-semibold text-white sm:text-xl">AI</dt>
          <dd className="mt-1 text-[10px] tracking-wide text-slate-400 uppercase">
            Applied systems
          </dd>
        </div>
      </dl>
    </aside>
  )
}
