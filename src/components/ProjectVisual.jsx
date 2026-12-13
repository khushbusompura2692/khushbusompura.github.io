export function ProjectVisual({ type, name }) {
  if (type === "meditation") {
    return (
      <Visual kicker="Native iOS" title={name}>
        <div className="flex h-full items-end justify-between">
          <div className="space-y-2">
            <span className="block h-px w-16 bg-[#6b5478]/50" />
            <span className="block h-px w-24 bg-[#6b5478]/35" />
            <span className="block h-px w-12 bg-[#6b5478]/20" />
          </div>
          <p className="text-[11px] tracking-[0.16em] text-[#6b5478] uppercase">
            Audio · Video · PDF
          </p>
        </div>
      </Visual>
    )
  }

  if (type === "agent") {
    return (
      <Visual kicker="RAG · LangGraph" title={name}>
        <div className="flex h-full flex-col justify-end gap-2">
          <p className="max-w-[78%] border border-[#6b5478]/20 bg-[#faf7f2] px-3 py-2 text-[11px] text-[#4a453f]">
            Retrieve from the knowledge base.
          </p>
          <p className="max-w-[82%] self-end bg-[#6b5478] px-3 py-2 text-[11px] text-[#faf7f2]">
            Grounded answer via Gemini
          </p>
        </div>
      </Visual>
    )
  }

  if (type === "media") {
    return (
      <Visual kicker="AVFoundation" title={name}>
        <div className="flex h-full flex-col justify-end">
          <div className="mb-3 h-px overflow-hidden bg-[#ddd4c8]">
            <div className="h-full w-2/3 bg-[#6b5478]" />
          </div>
          <p className="text-[11px] tracking-[0.16em] text-[#6b5478] uppercase">
            AVPlayer · Google Cast
          </p>
        </div>
      </Visual>
    )
  }

  if (type === "ecommerce") {
    return (
      <Visual kicker="Swift · iOS commerce" title={name}>
        <div className="grid h-full grid-cols-3 gap-2">
          {[
            ["Availability", "Today · Future"],
            ["Delivery", "By location"],
            ["Orders", "Recurring"],
          ].map(([label, detail]) => (
            <div
              key={label}
              className="flex flex-col justify-end border border-[#ddd4c8] bg-[#faf7f2] p-2.5"
            >
              <p className="text-[10px] tracking-[0.1em] text-[#6b5478] uppercase">
                {label}
              </p>
              <p className="mt-1 text-[11px] text-[#4a453f]">{detail}</p>
            </div>
          ))}
        </div>
      </Visual>
    )
  }

  return (
    <Visual kicker="StoreKit · RevenueCat" title={name}>
      <div className="grid h-full grid-cols-2 gap-3">
        {["Entitlements", "Cross-platform"].map((label) => (
          <div
            key={label}
            className="flex flex-col justify-end border border-[#ddd4c8] bg-[#faf7f2] p-3"
          >
            <p className="text-[11px] tracking-[0.12em] text-[#6b645c] uppercase">
              {label}
            </p>
          </div>
        ))}
      </div>
    </Visual>
  )
}

function Visual({ kicker, title, children }) {
  return (
    <div className="border border-[#ddd4c8] bg-[#efe8f2]/70">
      <div className="flex items-center justify-between border-b border-[#ddd4c8] px-4 py-2.5">
        <p className="text-[11px] tracking-[0.16em] text-[#6b5478] uppercase">
          {kicker}
        </p>
        <p className="truncate pl-4 text-[11px] text-[#6b645c]">{title}</p>
      </div>
      <div className="relative h-40 p-4 sm:h-44">{children}</div>
    </div>
  )
}
