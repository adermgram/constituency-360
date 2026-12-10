import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Search } from "lucide-react"
import { Perforation, Portrait, RouteList, Wordmark } from "./bits"
import { categories, wards, type Case } from "./data"

export type User = { name: string; email: string; role: string }
export const demoUser: User = { name: "Hon. Kwakye Ofosu", email: "office@aak-constituency.example", role: "Member of Parliament" }

// Demo login for the pitch.
const DEMO_EMAIL = "hon.kwakyeofosu@aak.gov.gh"
const DEMO_PASSWORD = "Akwaaba2026"

const focus = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
// Rough ward map used as quiet background art on the sign-in screen.
const art = ["col-span-2 row-span-2", "col-span-2 col-start-3", "col-span-2 col-start-5 row-span-2", "col-start-3", "col-start-4"]

export function Login({ onLogin, onPortal }: { onLogin: (u: User) => void; onPortal: () => void }) {
  const [email, setEmail] = useState("")
  const [pw, setPw] = useState("")
  const [err, setErr] = useState("")
  const [busy, setBusy] = useState(false)

  // Demo-only check. Credentials sit in the source, so this is not real security.
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.")
    if (!pw) return setErr("Enter your password.")
    setErr(""); setBusy(true)
    setTimeout(() => {
      if (email.trim().toLowerCase() === DEMO_EMAIL && pw === DEMO_PASSWORD) onLogin(demoUser)
      else { setBusy(false); setErr("Wrong email or password. Please try again.") }
    }, 600)
  }

  return (
    <div className="relative isolate min-h-svh overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-16 top-10 hidden w-[44rem] auto-rows-[7.5rem] grid-cols-6 gap-1.5 opacity-90 lg:grid">
          {art.map((c, i) => <div key={i} className={`tile-in rounded-sm border border-white/15 ${c} ${i === 1 ? "bg-signal/70" : i === 3 ? "bg-amber/80" : "bg-white/[.04]"}`} style={{ animationDelay: `${i * 90}ms` }} />)}
        </div>
        <span className="display absolute -bottom-10 -left-3 select-none text-[16rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.16)] md:text-[24rem]">AAK</span>
        <div className="kente absolute inset-x-0 top-0 h-1.5" />
      </div>

      <div className="mx-auto flex min-h-svh max-w-6xl flex-col gap-10 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="space-y-8 lg:max-w-lg">
          <Wordmark />
          <div className="flex items-center gap-4">
            <Portrait />
            <div><p className="text-sm font-medium uppercase tracking-widest text-amber">Akwaaba</p><p className="display text-xl">Hon. Felix Kwakye Ofosu</p><p className="text-sm text-white/70">MP, Abura Asebu Kwamankese<br />Minister of State, Government Communications</p></div>
          </div>
          <h1 className="display text-4xl sm:text-5xl lg:text-6xl">Every voice in Abura Asebu Kwamankese, answered.</h1>
          <p className="max-w-md text-lg text-white/75">Requests from Abura Dunkwa to Asebu, by WhatsApp, phone call or walk-in, in one place. Each one tracked to the project that fixes it, so you can say what has been done and show it.</p>
        </div>

        <div className="w-full max-w-sm text-ink">
          <form onSubmit={submit} className="space-y-4 rounded-t-md bg-white p-6">
            <h2 className="display text-2xl">Staff sign in</h2>
            <div className="grid gap-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" placeholder="you@aak-office.gov.gh" value={email} onChange={e => setEmail(e.target.value)} /></div>
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between"><Label htmlFor="pw">Password</Label><button type="button" onClick={() => setErr("Password reset isn't set up in this demo.")} className={`text-xs text-muted-foreground hover:text-foreground ${focus}`}>Forgot password?</button></div>
              <Input id="pw" type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} />
            </div>
            {err && <p role="alert" className="text-sm text-alert">{err}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
          </form>
          <Perforation notch="bg-ink" />
          <div className="space-y-3 rounded-b-md bg-white p-6 pt-5">
            <p className="text-sm text-muted-foreground">Just looking? Open the office with sample requests and the constituency project tracker.</p>
            <Button variant="outline" className="w-full" onClick={() => onLogin(demoUser)}>Open the constituency office</Button>
          </div>
          <p className="mt-5 text-center text-sm text-white/75">Resident of AAK? <button onClick={onPortal} className={`rounded-sm font-medium text-white underline underline-offset-4 ${focus}`}>Send a request to the MP's office</button></p>
        </div>
      </div>
    </div>
  )
}

const Pick = ({ id, value, onChange, items, placeholder }: { id: string; value: string; onChange: (v: string) => void; items: string[]; placeholder: string }) => (
  <Select value={value || null} onValueChange={v => onChange(String(v ?? ""))}>
    <SelectTrigger id={id} className="w-full"><SelectValue placeholder={placeholder} /></SelectTrigger>
    <SelectContent alignItemWithTrigger={false}>{items.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
  </Select>
)

export function Portal({ cases, onSubmit, onBack }: { cases: Case[]; onSubmit: (c: Omit<Case, "id">) => string; onBack: () => void }) {
  const [tab, setTab] = useState("submit")
  const [f, setF] = useState({ name: "", phone: "", ward: "", category: "Roads", issue: "" })
  const [done, setDone] = useState("")
  const [id, setId] = useState("")
  const [found, setFound] = useState<Case | null | undefined>()

  const valid = f.name.trim() && f.phone.trim() && f.issue.trim()
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid) return
    setDone(onSubmit({ name: f.name.trim(), issue: f.issue.trim(), category: f.category, ward: f.ward || "Unassigned", officer: "—", status: "New", days: 0, channel: "Web" }))
    setF({ name: "", phone: "", ward: "", category: "Roads", issue: "" })
  }
  const track = (e: React.FormEvent) => { e.preventDefault(); setFound(cases.find(c => c.id.toLowerCase() === id.trim().toLowerCase()) ?? null) }

  return (
    <div className="min-h-svh bg-background">
      <header className="bg-ink text-white"><div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 md:px-8"><Wordmark /><Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white" onClick={onBack}><ArrowLeft /> Office sign in</Button></div></header>
      <main className="mx-auto max-w-xl space-y-6 px-4 py-10">
        <div><h1 className="display text-4xl">Talk to your MP's office</h1><p className="mt-2 text-muted-foreground">Abura Asebu Kwamankese residents: tell Hon. Kwakye Ofosu's office about a road, school, clinic or any other problem, or check on one you already reported.</p></div>
        <Tabs value={tab} onValueChange={v => { setTab(String(v)); setDone(""); setFound(undefined) }}>
          <TabsList><TabsTrigger value="submit">Submit a request</TabsTrigger><TabsTrigger value="track">Track a request</TabsTrigger></TabsList>
        </Tabs>

        {tab === "submit" && (done ? (
          <div role="status" className="text-ink">
            <div className="space-y-1 rounded-t-md bg-white p-6 ring-1 ring-ink/10">
              <p className="text-muted-foreground">Request received. Your reference number is</p>
              <p className="num text-5xl">{done}</p>
            </div>
            <Perforation notch="bg-background" />
            <div className="space-y-4 rounded-b-md bg-white p-6 pt-5 ring-1 ring-ink/10">
              <p className="text-sm text-muted-foreground">Keep this number. You'll get updates by text message.</p>
              <div className="flex gap-2"><Button variant="outline" onClick={() => setDone("")}>Submit another</Button><Button onClick={() => { setTab("track"); setId(done); setFound(cases.find(c => c.id === done) ?? null); setDone("") }}>Track this request</Button></div>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4 rounded-md border bg-card p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5"><Label htmlFor="n">Full name</Label><Input id="n" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
              <div className="grid gap-1.5"><Label htmlFor="p">Phone</Label><Input id="p" type="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} /></div>
              <div className="grid gap-1.5"><Label htmlFor="w">Community</Label><Pick id="w" placeholder="Select your town" value={f.ward} onChange={ward => setF({ ...f, ward })} items={wards} /></div>
              <div className="grid gap-1.5"><Label htmlFor="c">Category</Label><Pick id="c" placeholder="Select category" value={f.category} onChange={category => setF({ ...f, category })} items={categories} /></div>
            </div>
            <div className="grid gap-1.5"><Label htmlFor="i">What's the problem?</Label><Textarea id="i" rows={4} placeholder="Describe the issue and where it is…" value={f.issue} onChange={e => setF({ ...f, issue: e.target.value })} /></div>
            <Button type="submit" className="w-full" disabled={!valid}>Submit request</Button>
          </form>
        ))}

        {tab === "track" && (
          <div className="space-y-5 rounded-md border bg-card p-6">
            <form onSubmit={track} className="flex gap-2"><Input aria-label="Reference number" placeholder="Reference number, e.g. C-1042" value={id} onChange={e => setId(e.target.value)} /><Button type="submit"><Search /> Track</Button></form>
            {found === null && <p role="status" className="text-sm text-muted-foreground">No request found with that number. Check your confirmation message and try again (demo: C-1042).</p>}
            {found && (
              <div className="space-y-5">
                <div><p className="num text-2xl">{found.id}</p><p className="font-medium">{found.issue}</p><p className="text-sm text-muted-foreground">{found.ward}, {found.category}</p></div>
                <RouteList status={found.status} late={false} note={found.officer === "—" ? "Waiting for an officer to pick this up." : `With ${found.officer}.`} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
