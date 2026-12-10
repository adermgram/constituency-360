import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { Bell, Download, ExternalLink, Globe, LogOut, Mail, MessageCircle, Phone, Plus, Search, Users } from "lucide-react"
import { Login, Portal, demoUser, type User } from "./Auth"
import { Bar, Dots, Portrait, Route, RouteList, Wordmark, dotCls, label } from "./bits"
import { initials, isOverdue, officers, pct, projects, seed, steps, trend, wards, type Case, type Page, type ProjectStatus, type Status } from "./data"

const focus = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
const keys = (e: React.KeyboardEvent<HTMLElement>) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click() } }
const channelIcon = { WhatsApp: MessageCircle, Phone, "Walk-in": Users, Web: Globe }
// Ward tiles are laid out like a rough map of the constituency.
const place = ["md:col-span-2 md:row-span-2", "md:col-span-2 md:col-start-3", "md:col-span-2 md:col-start-5 md:row-span-2", "md:col-start-3", "md:col-start-4"]
const nav: Page[] = ["Dashboard", "Projects", "Cases", "Constituents", "Communities", "Reports", "Settings"]
const projTone: Record<ProjectStatus, string> = { Delivered: "bg-ink text-white", "Under construction": "bg-signal text-white", Announced: "bg-amber text-ink" }

function Panel({ title, desc, action, children, flush }: { title?: string; desc?: string; action?: React.ReactNode; children: React.ReactNode; flush?: boolean }) {
  return (
    <section className="min-w-0 rounded-md border bg-card">
      {title && <header className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"><div><h2 className="display text-lg">{title}</h2>{desc && <p className="text-sm text-muted-foreground">{desc}</p>}</div>{action}</header>}
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  )
}

const Stats = ({ items }: { items: [string, string | number, boolean?][] }) => (
  <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-md border bg-border ${items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"}`}>
    {items.map(([k, v, bad]) => (
      <div key={k} className="bg-card p-5"><dd className={`num text-4xl ${bad ? "text-alert" : ""}`}>{v}</dd><dt className="text-sm text-muted-foreground">{k}</dt></div>
    ))}
  </dl>
)

function CasesTable({ rows, onOpen }: { rows: Case[]; onOpen: (c: Case) => void }) {
  return (
    <Table className="[&_td:first-child]:pl-5 [&_td:last-child]:pr-5 [&_th:first-child]:pl-5 [&_th:last-child]:pr-5">
      <TableHeader><TableRow><TableHead>Request</TableHead><TableHead>Resident</TableHead><TableHead className="hidden md:table-cell">Community</TableHead><TableHead className="hidden lg:table-cell">Officer</TableHead><TableHead>Progress</TableHead><TableHead className="text-right">Age</TableHead></TableRow></TableHeader>
      <TableBody>
        {rows.map(c => {
          const Ch = channelIcon[c.channel], late = isOverdue(c)
          return (
            <TableRow key={c.id} tabIndex={0} onKeyDown={keys} aria-label={`Open request ${c.id}: ${c.issue}`} className={`cursor-pointer ${focus}`} onClick={() => onOpen(c)}>
              <TableCell className="py-3"><p className="font-medium">{c.issue}</p><p className="flex items-center gap-2 text-xs text-muted-foreground"><span className="num">{c.id}</span><span>{c.category}</span><Ch className="size-3" aria-label={`via ${c.channel}`} /></p></TableCell>
              <TableCell><span className="flex items-center gap-2"><Avatar className="size-7"><AvatarFallback className="text-xs">{initials(c.name)}</AvatarFallback></Avatar>{c.name}</span></TableCell>
              <TableCell className="hidden md:table-cell">{c.ward}</TableCell>
              <TableCell className="hidden lg:table-cell">{c.officer}</TableCell>
              <TableCell><span className="flex items-center gap-3"><Route status={c.status} late={late} /><span className={`hidden text-sm xl:inline ${late ? "font-medium text-alert" : "text-muted-foreground"}`}>{label(c.status)}</span></span></TableCell>
              <TableCell className={`num text-right ${late ? "text-alert" : "text-muted-foreground"}`}>{c.days}d</TableCell>
            </TableRow>
          )
        })}
        {!rows.length && <TableRow><TableCell colSpan={6} className="h-24 text-center text-muted-foreground">No requests match. Try a different name, town or reference number.</TableCell></TableRow>}
      </TableBody>
    </Table>
  )
}

export default function App() {
  // Open /?demo to land straight in the office (handy for showing it live).
  const demo = new URLSearchParams(location.search).has("demo")
  const [view, setView] = useState<"login" | "portal" | "app">(demo ? "app" : "login")
  const [user, setUser] = useState<User | null>(demo ? demoUser : null)
  const [cases, setCases] = useState(seed)
  const add = (c: Omit<Case, "id">) => {
    const id = `C-${Math.max(...cases.map(x => +x.id.slice(2))) + 1}`
    setCases(cs => [{ ...c, id }, ...cs]); return id
  }
  return <>
    {view === "app" && user ? <Office user={user} cases={cases} setCases={setCases} add={add} onLogout={() => { setUser(null); setView("login"); toast("Signed out") }} />
      : view === "portal" ? <Portal cases={cases} onSubmit={add} onBack={() => setView("login")} />
      : <Login onPortal={() => setView("portal")} onLogin={u => { setUser(u); setView("app"); toast.success(`Welcome, ${u.name}`) }} />}
    <Toaster position="bottom-right" />
  </>
}

function Office({ user, cases, setCases, add, onLogout }: { user: User; cases: Case[]; setCases: (c: Case[]) => void; add: (c: Omit<Case, "id">) => string; onLogout: () => void }) {
  const [page, setPage] = useState<Page>(new URLSearchParams(location.search).get("page") === "projects" ? "Projects" : "Dashboard")
  const [filter, setFilter] = useState("All")
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState<Case | null>(null)
  const [form, setForm] = useState({ name: "", ward: "", issue: "" })

  const h = new Date().getHours(), greeting = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"
  const count = (s: Status) => cases.filter(c => c.status === s).length
  const late = cases.filter(isOverdue)
  const fresh = cases.filter(c => c.status === "New")
  const attention = [...late, ...fresh.filter(c => !isOverdue(c))].sort((a, b) => b.days - a.days)
  const openCount = cases.length - count("Resolved")
  const match = (c: Case) => (c.issue + c.name + c.id + c.ward).toLowerCase().includes(q.toLowerCase())
  const by = (key: "category" | "channel") => Object.entries(cases.reduce<Record<string, number>>((a, c) => ({ ...a, [c[key]]: (a[c[key]] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])
  const go = (p: Page) => { setPage(p); setQ("") }
  const goCases = (query: string) => { setQ(query); setFilter("All"); setPage("Cases") }
  const delivered = projects.filter(p => p.status === "Delivered"), building = projects.filter(p => p.status === "Under construction")
  const unwarded = cases.filter(c => !wards.includes(c.ward)).length

  const summary = late.length || fresh.length
    ? [late.length && `${late.length} ${late.length === 1 ? "request is" : "requests are"} overdue`, fresh.length && `${fresh.length} ${fresh.length === 1 ? "is" : "are"} waiting for an officer`].filter(Boolean).join(", and ") + "."
    : "Every request is on track."
  const subtitle: Record<Exclude<Page, "Dashboard">, string> = {
    Cases: "Every request from residents, from first contact to resolution.",
    Constituents: "Everyone in the constituency who has reached your office.",
    Communities: "Open requests and response in each town.",
    Projects: "What has been delivered, what is being built, and what has been promised. Taken from public reports.",
    Reports: "Performance and trends for management.",
    Settings: "Constituency office profile, notifications and team.",
  }

  const submit = () => {
    if (!form.name.trim() || !form.issue.trim()) return
    const id = add({ name: form.name.trim(), issue: form.issue.trim(), category: "General", ward: form.ward || "Unassigned", officer: "—", status: "New", days: 0, channel: "Walk-in" })
    setForm({ name: "", ward: "", issue: "" }); setOpen(false); toast.success(`Request ${id} created`)
  }

  const constituents = Object.values(cases.reduce<Record<string, { name: string; ward: string; total: number; open: number; last: number; channel: Case["channel"] }>>((a, c) => {
    const p = a[c.name] ?? { name: c.name, ward: c.ward, total: 0, open: 0, last: c.days, channel: c.channel }
    a[c.name] = { ...p, total: p.total + 1, open: p.open + (c.status !== "Resolved" ? 1 : 0), last: Math.min(p.last, c.days) }
    return a
  }, {})).filter(p => (p.name + p.ward).toLowerCase().includes(q.toLowerCase()))

  const navLinks = (cls: string) => (
    <nav className={cls} aria-label="Main">
      {nav.map(p => (
        <button key={p} aria-current={page === p ? "page" : undefined} onClick={() => go(p)} className={`relative shrink-0 px-3 text-sm text-white/70 transition-colors hover:text-white aria-[current=page]:text-white ${focus}`}>
          {p === "Cases" ? "Requests" : p}{p === "Cases" && <span className="ml-1.5 rounded-sm bg-white/15 px-1.5 text-xs text-white">{openCount}</span>}
          {page === p && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-amber" />}
        </button>
      ))}
    </nav>
  )

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-30 bg-ink text-white">
        <div className="kente h-1" />
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 md:gap-8 md:px-8">
          <button onClick={() => go("Dashboard")} aria-label="AAK Constituency Office dashboard" className={`rounded-sm ${focus}`}><Wordmark /></button>
          {navLinks("hidden h-full items-stretch md:flex")}
          <div className="ml-auto flex items-center gap-2">
            {page !== "Settings" && (
              <div className="relative hidden sm:block">
                <Search className="absolute left-2.5 top-2.5 size-4 text-white/60" />
                <Input type="search" aria-label="Search" value={q} placeholder="Search requests" onChange={e => { setQ(e.target.value); if (e.target.value && !["Cases", "Constituents", "Communities", "Projects"].includes(page)) setPage("Cases") }}
                  className="w-40 border-white/20 bg-white/10 pl-8 text-white placeholder:text-white/60 focus-visible:border-amber focus-visible:ring-amber/40" />
              </div>
            )}
            <span className="hidden whitespace-nowrap rounded-sm border border-amber/60 px-2 py-0.5 text-xs text-amber min-[1500px]:inline">Demo: sample requests</span>
            <Button size="icon" variant="ghost" aria-label="Notifications" className="text-white hover:bg-white/10 hover:text-white" onClick={() => toast(`${late.length} requests are overdue`, { description: "Open the Requests page to follow up." })}><Bell /></Button>
            <Button className="bg-amber px-2.5 text-ink hover:bg-amber/85 sm:px-3" onClick={() => setOpen(true)}><Plus /> <span className="max-sm:sr-only">New request</span></Button>
            <Button size="icon" variant="ghost" aria-label={`Sign out ${user.name}`} className="text-white hover:bg-white/10 hover:text-white" onClick={onLogout}><LogOut /></Button>
          </div>
        </div>
        {navLinks("flex h-10 overflow-x-auto border-t border-white/10 px-1 md:hidden")}
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 md:px-8">
        <div className="flex items-center gap-4">
          {page === "Dashboard" && <Portrait className="hidden size-20 shrink-0 sm:grid" />}
          <div>
          <h1 className="display text-3xl md:text-5xl">{page === "Dashboard" ? <>{greeting}, <span className="capitalize">{user.name}</span></> : page === "Cases" ? "Requests" : page}</h1>
          <p className="mt-2 max-w-prose text-muted-foreground">{page === "Dashboard" ? summary : subtitle[page]}</p>
          </div>
        </div>

        {page === "Dashboard" && <>
          <section aria-label="Delivery record" className="grid grid-cols-2 gap-px overflow-hidden rounded-md bg-ink text-white sm:grid-cols-4">
            {([[`${delivered.length}`, "projects delivered since Oct 2025"], ["10,000", "desks and chairs for 5 SHS"], [`${building.length}`, "projects under construction"], ["5", "schools and clinics inaugurated in Mar 2026"]] as const).map(([v, k]) => (
              <button key={k} onClick={() => go("Projects")} className={`bg-ink p-5 text-left transition-colors hover:bg-white/10 ${focus}`}><span className="num block text-4xl text-amber">{v}</span><span className="text-sm text-white/75">{k}</span></button>
            ))}
          </section>
          <Stats items={[["Open requests", openCount], ["Resolved", count("Resolved")], ["Overdue (over 7 days)", late.length, late.length > 0], ["Residents updated", "2,481"]]} />
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Panel title="Communities" desc="Each dot is a request. Darker tiles have more open requests.">
                <div className="grid auto-rows-[8rem] grid-cols-2 gap-1.5 md:auto-rows-[9rem] md:grid-cols-6">
                  {wards.map((w, i) => {
                    const wc = cases.filter(c => c.ward === w), n = wc.filter(c => c.status !== "Resolved").length
                    return (
                      <button key={w} onClick={() => goCases(w)} aria-label={`${w}: ${n} open of ${wc.length} requests. Show requests.`} style={{ background: `color-mix(in oklab, var(--color-signal) ${Math.min(n * 9, 36)}%, white)`, animationDelay: `${i * 70}ms` }}
                        className={`tile-in ${place[i]} flex flex-col justify-between rounded-sm border border-ink/15 p-3 text-left transition-transform hover:-translate-y-0.5 ${focus}`}>
                        <span className="font-medium">{w}</span>
                        <span className="num text-5xl leading-none">{n}<span className="ml-1.5 font-sans text-sm font-normal text-ink/70">open</span></span>
                        <Dots cases={wc} />
                      </button>
                    )
                  })}
                </div>
                {unwarded > 0 && <p className="mt-3 text-sm text-muted-foreground">{unwarded} {unwarded === 1 ? "request has" : "requests have"} no community yet.</p>}
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm">
                  {steps.map(s => <li key={s} className="flex items-center gap-2"><span className={`size-3.5 rounded-full ${dotCls[s]}`} />{label(s)}</li>)}
                  <li className="flex items-center gap-2"><span className="size-3.5 rounded-full outline-2 outline-offset-2 outline-alert" />Over 7 days</li>
                </ul>
              </Panel>
            </div>
            <div className="lg:col-span-4">
              <Panel title="Needs attention" desc="Overdue requests and ones no officer has picked up.">
                {attention.length ? (
                  <ol className="relative ml-1.5 space-y-1 border-l-2 border-ink/15 pl-5">
                    {attention.map(c => (
                      <li key={c.id} className="relative">
                        <span className={`absolute -left-[1.75rem] top-4 size-3 rounded-full ring-4 ring-card ${isOverdue(c) ? "bg-alert" : "bg-amber"}`} />
                        <button onClick={() => setSel(c)} className={`flex w-full items-start justify-between gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-muted ${focus}`}>
                          <span className="min-w-0"><span className="block font-medium">{c.issue}</span><span className="text-sm text-muted-foreground">{c.ward}, {c.officer === "—" ? "no officer yet" : c.officer}</span></span>
                          <span className={`num shrink-0 text-sm ${isOverdue(c) ? "text-alert" : "text-warn"}`}>{isOverdue(c) ? `${c.days}d` : "New"}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                ) : <p className="py-6 text-center text-muted-foreground">Nothing needs attention.</p>}
              </Panel>
            </div>
          </div>
          <Panel flush title="Latest requests" action={<Button variant="outline" size="sm" onClick={() => go("Cases")}>View all requests</Button>}>
            <CasesTable rows={cases.slice(0, 5)} onOpen={setSel} />
          </Panel>
        </>}

        {page === "Projects" && <>
          <Stats items={[["Delivered", delivered.length], ["Under construction", building.length], ["Announced", projects.filter(p => p.status === "Announced").length]]} />
          <section className="grid gap-4 md:grid-cols-2">
            {projects.filter(p => (p.title + p.where + p.detail).toLowerCase().includes(q.toLowerCase())).map(p => (
              <article key={p.title} className="flex flex-col gap-3 rounded-md border bg-card p-5">
                <div className="flex items-start justify-between gap-3"><h2 className="display text-xl">{p.title}</h2><span className={`shrink-0 rounded-sm px-2 py-0.5 text-xs font-medium ${projTone[p.status]}`}>{p.status}</span></div>
                <p className="text-sm font-medium text-signal">{p.where} <span className="font-normal text-muted-foreground">· {p.when}</span></p>
                <p className="flex-1 text-sm text-muted-foreground">{p.detail}</p>
                {p.source && <a href={p.source} target="_blank" rel="noreferrer" className={`inline-flex w-fit items-center gap-1.5 rounded-sm text-sm underline underline-offset-4 ${focus}`}>Source: {p.sourceName} <ExternalLink className="size-3.5" /></a>}
              </article>
            ))}
          </section>
        </>}

        {page === "Cases" && (
          <Panel flush title="All requests" desc={`${cases.length} requests, ${late.length} overdue`}
            action={<Tabs value={filter} onValueChange={v => setFilter(String(v))}><TabsList>{["All", "New", "Assigned", "In progress", "Resolved"].map(t => <TabsTrigger key={t} value={t}>{t === "New" ? "Received" : t}</TabsTrigger>)}</TabsList></Tabs>}>
            <CasesTable rows={cases.filter(c => (filter === "All" || c.status === filter) && match(c))} onOpen={setSel} />
          </Panel>
        )}

        {page === "Constituents" && (
          <Panel flush title="Constituent directory" desc={`${constituents.length} people with logged requests`}>
            <Table className="[&_td:first-child]:pl-5 [&_td:last-child]:pr-5 [&_th:first-child]:pl-5 [&_th:last-child]:pr-5">
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Community</TableHead><TableHead className="hidden md:table-cell">Reached us by</TableHead><TableHead>Requests</TableHead><TableHead>Open</TableHead><TableHead className="text-right">Last contact</TableHead></TableRow></TableHeader>
              <TableBody>
                {constituents.map(p => {
                  const Ch = channelIcon[p.channel]
                  return (
                    <TableRow key={p.name} tabIndex={0} onKeyDown={keys} aria-label={`Show cases from ${p.name}`} className={`cursor-pointer ${focus}`} onClick={() => goCases(p.name)}>
                      <TableCell className="py-3"><span className="flex items-center gap-2"><Avatar className="size-8"><AvatarFallback className="text-xs">{initials(p.name)}</AvatarFallback></Avatar><span className="font-medium">{p.name}</span></span></TableCell>
                      <TableCell>{p.ward}</TableCell>
                      <TableCell className="hidden md:table-cell"><span className="flex items-center gap-1.5 text-muted-foreground"><Ch className="size-3.5" />{p.channel}</span></TableCell>
                      <TableCell className="num">{p.total}</TableCell>
                      <TableCell className="num">{p.open || <span className="text-muted-foreground">0</span>}</TableCell>
                      <TableCell className="text-right text-muted-foreground">{p.last} days ago</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Panel>
        )}

        {page === "Communities" && (
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {wards.filter(w => w.toLowerCase().includes(q.toLowerCase())).map(w => {
              const wc = cases.filter(c => c.ward === w), done = wc.filter(c => c.status === "Resolved").length
              const top = Object.entries(wc.reduce<Record<string, number>>((a, c) => ({ ...a, [c.category]: (a[c.category] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0]
              return (
                <button key={w} onClick={() => goCases(w)} aria-label={`Show requests in ${w}`} className={`space-y-4 rounded-md border bg-card p-5 text-left transition-colors hover:border-ink/40 ${focus}`}>
                  <span className="flex items-center justify-between"><span className="display text-xl">{w}</span>{wc.some(isOverdue) && <span className="text-sm font-medium text-alert">{wc.filter(isOverdue).length} overdue</span>}</span>
                  <span className="flex gap-8">{([["Open", wc.length - done], ["Resolved", done], ["Total", wc.length]] as const).map(([k, v]) => <span key={k}><span className="num block text-3xl">{v}</span><span className="text-sm text-muted-foreground">{k}</span></span>)}</span>
                  <Dots cases={wc} />
                  <span className="block space-y-1.5"><span className="flex justify-between text-sm"><span className="text-muted-foreground">Resolved</span><span className="num">{pct(done, wc.length)}%</span></span><Bar value={pct(done, wc.length)} /></span>
                  <span className="block text-sm text-muted-foreground">Most common issue: <span className="text-foreground">{top?.[0] ?? "none yet"}</span></span>
                </button>
              )
            })}
          </section>
        )}

        {page === "Reports" && <>
          <div className="flex justify-end"><Button variant="outline" onClick={() => toast.success("Report exported", { description: "constituency-report.pdf" })}><Download /> Export report</Button></div>
          <Stats items={[["Resolution rate", `${pct(count("Resolved"), cases.length)}%`], ["Average days to resolve", "5.2"], ["Requests this month", cases.length]]} />
          <Panel title="Requests per week" desc="Sample data. Last 12 weeks, all channels">
            <div className="flex h-44 items-end gap-2" role="img" aria-label={`Weekly requests over 12 weeks, rising from ${trend[0]} to ${trend[trend.length - 1]}`}>
              {trend.map((v, i) => <div key={i} title={`${v} requests`} className="flex-1 rounded-t-sm bg-signal" style={{ height: `${(v / 50) * 100}%`, opacity: 0.45 + (i / trend.length) * 0.55 }} />)}
            </div>
          </Panel>
          <div className="grid gap-4 lg:grid-cols-2">
            {([["By category", "Recurring community problems", "category"], ["By channel", "How residents reach the office", "channel"]] as const).map(([t, d, k]) => (
              <Panel key={t} title={t} desc={d}>
                <div className="space-y-4">{by(k).map(([n, v]) => <div key={n} className="space-y-1.5"><div className="flex justify-between text-sm"><span>{n}</span><span className="num">{v}</span></div><Bar value={v} max={by(k)[0][1]} /></div>)}</div>
              </Panel>
            ))}
          </div>
          <Panel flush title="Officer workload" desc="Requests and resolution by responsible officer">
            <Table className="[&_td:first-child]:pl-5 [&_td:last-child]:pr-5 [&_th:first-child]:pl-5 [&_th:last-child]:pr-5">
              <TableHeader><TableRow><TableHead>Officer</TableHead><TableHead>Assigned</TableHead><TableHead>Resolved</TableHead><TableHead>Overdue</TableHead><TableHead className="w-1/3">Resolution</TableHead></TableRow></TableHeader>
              <TableBody>
                {officers.map(o => {
                  const oc = cases.filter(c => c.officer === o), r = oc.filter(c => c.status === "Resolved").length
                  return (
                    <TableRow key={o}>
                      <TableCell className="py-3"><span className="flex items-center gap-2"><Avatar className="size-7"><AvatarFallback className="text-xs">{initials(o)}</AvatarFallback></Avatar>{o}</span></TableCell>
                      <TableCell className="num">{oc.length}</TableCell><TableCell className="num">{r}</TableCell>
                      <TableCell className={`num ${oc.some(isOverdue) ? "text-alert" : ""}`}>{oc.filter(isOverdue).length}</TableCell>
                      <TableCell><span className="flex items-center gap-2"><span className="flex-1"><Bar value={pct(r, oc.length)} /></span><span className="num w-10 text-right text-sm">{pct(r, oc.length)}%</span></span></TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Panel>
        </>}

        {page === "Settings" && (
          <section className="grid gap-4 lg:grid-cols-2">
            <Panel title="Office profile" desc="Shown on updates sent to residents">
              <div className="space-y-4">
                {[["Office name", "AAK Constituency Office"], ["Representative", "Hon. Felix Kwakye Ofosu, MP"], ["Contact email", "To be confirmed"], ["Phone", "To be confirmed"]].map(([k, v]) => (
                  <div key={k} className="grid gap-1.5"><Label htmlFor={k}>{k}</Label><Input id={k} defaultValue={v} /></div>
                ))}
                <Button onClick={() => toast.success("Office profile saved")}>Save changes</Button>
              </div>
            </Panel>
            <div className="space-y-4">
              <Panel title="Notifications" desc="When residents and staff are told about changes">
                <div className="space-y-4">
                  {[["Text residents when their request changes", true], ["Send WhatsApp updates", true], ["Email an officer when a request is assigned", true], ["Send management a daily overdue summary", false]].map(([k, v]) => (
                    <div key={k as string} className="flex items-center justify-between gap-4"><Label htmlFor={k as string} className="font-normal">{k}</Label><Switch id={k as string} defaultChecked={v as boolean} onCheckedChange={on => toast(`${k}: ${on ? "on" : "off"}`)} /></div>
                  ))}
                </div>
              </Panel>
              <Panel title="Team" desc="Officers who handle cases" action={<Button variant="outline" size="sm" onClick={() => toast("Invite link copied")}><Plus /> Invite officer</Button>}>
                <div className="space-y-3">
                  {officers.map(o => <div key={o} className="flex items-center gap-3"><Avatar className="size-8"><AvatarFallback className="text-xs">{initials(o)}</AvatarFallback></Avatar><div className="flex-1"><p className="text-sm font-medium">{o}</p><p className="text-xs text-muted-foreground">Case officer</p></div><Button variant="ghost" size="icon" aria-label={`Email ${o}`}><Mail /></Button></div>)}
                </div>
              </Panel>
            </div>
          </section>
        )}
      </main>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle className="display text-xl">New request</DialogTitle><DialogDescription>Log a request that came in by walk-in, call or message.</DialogDescription></DialogHeader>
          <div className="grid gap-3">
            <div className="grid gap-1.5"><Label htmlFor="nc-name">Resident name</Label><Input id="nc-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="grid gap-1.5"><Label htmlFor="nc-ward">Community</Label><Input id="nc-ward" placeholder="e.g. Abakrampa" value={form.ward} onChange={e => setForm({ ...form, ward: e.target.value })} /></div>
            <div className="grid gap-1.5"><Label htmlFor="nc-issue">Issue</Label><Textarea id="nc-issue" placeholder="What happened, and where?" value={form.issue} onChange={e => setForm({ ...form, issue: e.target.value })} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit} disabled={!form.name.trim() || !form.issue.trim()}>Create request</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet open={!!sel} onOpenChange={o => !o && setSel(null)}>
        <SheetContent className="sm:max-w-md">
          {sel && <>
            <SheetHeader>
              <SheetTitle className="display pr-8 text-2xl">{sel.issue}</SheetTitle>
              <SheetDescription>{sel.id} from {sel.ward}, received by {sel.channel}</SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-4">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y py-4 text-sm">
                {[["Resident", sel.name], ["Officer", sel.officer === "—" ? "Not assigned" : sel.officer], ["Category", sel.category], ["Open for", `${sel.days} days`]].map(([k, v]) => <div key={k}><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>)}
              </dl>
              <div>
                <p className="mb-3 font-medium">Progress</p>
                <RouteList status={sel.status} late={isOverdue(sel)} note={`${sel.days} days open, ${sel.officer === "—" ? "no officer yet" : `with ${sel.officer}`}`} />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" disabled={sel.status === "Resolved"} onClick={() => { setCases(cases.map(c => c.id === sel.id ? { ...c, status: "Resolved" } : c)); setSel(null); toast.success(`${sel.id} resolved`, { description: `${sel.name} will be told.` }) }}>Mark resolved</Button>
                <Button variant="outline" className="flex-1" onClick={() => toast.success(`Update sent to ${sel.name}`, { description: `via ${sel.channel === "Walk-in" ? "SMS" : sel.channel}` })}><MessageCircle /> Send update</Button>
              </div>
            </div>
          </>}
        </SheetContent>
      </Sheet>
    </div>
  )
}
