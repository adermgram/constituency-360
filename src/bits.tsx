import { Fragment, useState } from "react"
import { isOverdue, steps, type Case, type Status } from "./data"

export const label = (s: Status) => (s === "New" ? "Received" : s)

// Every case is a journey along four stops; colour says whether it is on track, late or done.
const tone = (s: Status, late: boolean) =>
  late ? { bg: "bg-alert", ring: "ring-alert/20" } : s === "Resolved" ? { bg: "bg-go", ring: "ring-go/20" } : { bg: "bg-signal", ring: "ring-signal/20" }

export function Route({ status, late }: { status: Status; late: boolean }) {
  const i = steps.indexOf(status), t = tone(status, late)
  return (
    <span role="img" aria-label={`${label(status)}, step ${i + 1} of 4`} className="inline-flex items-center">
      {steps.map((s, k) => (
        <Fragment key={s}>
          {k > 0 && <span className={`h-0.5 w-4 ${k <= i ? t.bg : "bg-ink/15"}`} />}
          <span className={`rounded-full ${k < i ? `size-2.5 ${t.bg}` : k === i ? `size-3.5 ring-4 ${t.bg} ${t.ring}` : "size-2.5 border-2 border-ink/25 bg-card"}`} />
        </Fragment>
      ))}
    </span>
  )
}

export function RouteList({ status, late, note }: { status: Status; late: boolean; note: string }) {
  const i = steps.indexOf(status), t = tone(status, late)
  return (
    <ol>
      {steps.map((s, k) => (
        <li key={s} className="relative pb-6 pl-8 last:pb-0">
          {k < steps.length - 1 && <span className={`absolute left-[7px] top-4 h-full w-0.5 ${k < i ? t.bg : "bg-ink/15"}`} />}
          <span className={`absolute left-0 top-1 size-4 rounded-full ${k < i ? t.bg : k === i ? `${t.bg} ring-4 ${t.ring}` : "border-2 border-ink/25 bg-card"}`} />
          <p className={k <= i ? "font-medium" : "text-muted-foreground"}>{label(s)}</p>
          {k === i && <p className="text-sm text-muted-foreground">{note}</p>}
        </li>
      ))}
    </ol>
  )
}

export const dotCls: Record<Status, string> = {
  New: "border-2 border-ink/60 bg-white",
  Assigned: "bg-amber",
  "In progress": "bg-signal",
  Resolved: "bg-go",
}

export function Dots({ cases }: { cases: Case[] }) {
  return (
    <span className="flex flex-wrap gap-2.5" aria-hidden>
      {cases.map((c, i) => (
        <span key={c.id} title={`${c.id}: ${c.issue}`} style={{ animationDelay: `${i * 45}ms` }}
          className={`dot-in size-3.5 rounded-full ${dotCls[c.status]} ${isOverdue(c) ? "outline-2 outline-offset-2 outline-alert" : ""}`} />
      ))}
    </span>
  )
}

export const Bar = ({ value, max = 100 }: { value: number; max?: number }) => (
  <span className="block h-2 rounded-sm bg-ink/10"><span className="block h-full rounded-sm bg-signal" style={{ width: `${Math.min((value / max) * 100, 100)}%` }} /></span>
)

export const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`display inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}>
    <span className="grid size-8 place-items-center rounded-sm bg-amber text-lg leading-none text-ink" aria-hidden>★</span>
    <span className="flex flex-col leading-tight max-[520px]:sr-only"><span className="text-sm">AAK Constituency Office</span><span className="text-[11px] font-medium tracking-wide text-white/60 max-xl:hidden">Hon. Felix Kwakye Ofosu, MP</span></span>
  </span>
)

// Drop his official portrait at public/felix.jpg; until then a monogram shows.
export function Portrait({ className = "size-24" }: { className?: string }) {
  const [ok, setOk] = useState(true)
  return ok
    ? <img src="/felix.jpg" alt="Hon. Felix Kwakye Ofosu" onError={() => setOk(false)} className={`${className} rounded-full border-4 border-amber object-cover object-top`} />
    : <span role="img" aria-label="Hon. Felix Kwakye Ofosu" className={`${className} display grid place-items-center rounded-full border-4 border-amber bg-signal text-white`}>FKO</span>
}

// Tear-off ticket divider. `notch` must match the surface behind the ticket.
export const Perforation = ({ notch }: { notch: string }) => (
  <div className="relative bg-white">
    <div className="mx-5 border-t-2 border-dashed border-ink/25" />
    <span className={`absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full ${notch}`} />
    <span className={`absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full ${notch}`} />
  </div>
)
