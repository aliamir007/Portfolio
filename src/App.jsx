import { useState } from 'react'
import { profile, skills, projects, moreProjects, highlights } from './data.js'

const PROFILE_REPOS = `${profile.github}?tab=repositories`
const links = [['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact']]

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function SectionTitle({ eyebrow, children }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-tangerine-dark">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-bold tracking-tight text-emerald-950">{children}</h2>
      <div className="mt-3 h-1 w-12 rounded-full bg-tangerine" />
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-emerald-950/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500 text-sm text-emerald-950">AA</span>
          Ali Amir
        </a>
        <nav className="hidden items-center gap-7 text-sm text-emerald-100 sm:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-white">{l}</a>)}
          <a href={profile.resume} download className="rounded-full bg-tangerine px-4 py-1.5 font-semibold text-emerald-950 hover:bg-tangerine-dark hover:text-white">Resume</a>
        </nav>
        <button className="text-sm text-emerald-100 sm:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 text-sm text-emerald-100 sm:hidden">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-700 text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-tangerine/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-20 sm:pt-28">
        <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-emerald-100 ring-1 ring-white/20">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-tangerine" />{profile.role}
        </span>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Hi, I'm <span className="text-tangerine">{profile.name}</span>.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-emerald-50/90">{profile.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3 text-sm">
          <a href="#projects" className="rounded-full bg-tangerine px-6 py-3 font-semibold text-emerald-950 shadow-lg shadow-black/20 hover:bg-tangerine-dark hover:text-white">View projects</a>
          <a href={profile.resume} download className="rounded-full bg-white px-6 py-3 font-semibold text-emerald-900 hover:bg-emerald-50">Download resume</a>
          <a href={profile.github} {...ext} className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">GitHub ↗</a>
        </div>
        <dl className="mt-14 grid max-w-xl grid-cols-3 gap-4 text-center">
          {[['5+', 'Full-stack projects'], ['2026', 'BSCS graduate'], ['MERN', '+ Next.js & AI']].map(([n, l]) => (
            <div key={l} className="rounded-xl bg-white/10 p-4 ring-1 ring-white/15">
              <dt className="text-xl font-bold text-tangerine sm:text-2xl">{n}</dt>
              <dd className="mt-1 text-xs text-emerald-100">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-5">
        <div className="md:col-span-2"><SectionTitle eyebrow="About me">Who I am</SectionTitle></div>
        <div className="space-y-4 md:col-span-3">
          {profile.about.map((p) => <p key={p} className="leading-relaxed text-slate-600">{p}</p>)}
          <ul className="grid gap-3 pt-3 sm:grid-cols-1">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-900 ring-1 ring-emerald-100">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-tangerine" />{h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ p, i }) {
  const repo = p.github || PROFILE_REPOS
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10">
      <div className="h-1.5 bg-gradient-to-r from-emerald-500 to-tangerine" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-sm font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="text-lg font-bold leading-tight text-emerald-950">{p.title}</h3>
              <p className="text-sm font-medium text-emerald-700">{p.tag}</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-tangerine-dark ring-1 ring-orange-200">{p.date}</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{p.summary}</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tangerine" /><span>{pt}</span></li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => <li key={s} className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-100">{s}</li>)}
        </ul>
        <div className="mt-auto flex gap-3 pt-6 text-sm font-semibold">
          {p.live && <a href={p.live} {...ext} className="rounded-full bg-tangerine px-4 py-2 text-emerald-950 hover:bg-tangerine-dark hover:text-white">Live demo ↗</a>}
          <a href={repo} {...ext} className="rounded-full bg-emerald-700 px-4 py-2 text-white hover:bg-emerald-800">
            {p.github ? 'GitHub ↗' : 'GitHub profile ↗'}
          </a>
        </div>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section id="projects" className="bg-emerald-50/70">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Featured work">Projects I'm proud of</SectionTitle>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
        </div>

        <h3 className="mt-16 text-xl font-bold text-emerald-950">More from GitHub</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((p) => (
            <a key={p.title} href={p.github} {...ext} className="group flex flex-col rounded-2xl bg-white p-5 ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:ring-tangerine hover:shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-emerald-950">{p.title}</h4>
                <span className="text-tangerine-dark transition group-hover:translate-x-0.5">↗</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => <li key={s} className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800">{s}</li>)}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Toolbox">Skills &amp; technologies</SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, gi) => (
            <div key={g.group} className="rounded-2xl p-5 ring-1 ring-emerald-100">
              <h3 className={`text-sm font-bold uppercase tracking-wider ${gi % 2 ? 'text-tangerine-dark' : 'text-emerald-700'}`}>{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${gi % 2 ? 'bg-orange-50 text-orange-800 ring-orange-200' : 'bg-emerald-50 text-emerald-800 ring-emerald-200'}`}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-emerald-950 to-emerald-800 text-white">
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-tangerine/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let's build something <span className="text-tangerine">great</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-emerald-100">I'm open to full-stack roles and interesting projects. Email is the quickest way to reach me.</p>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-block break-all rounded-full bg-tangerine px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-black/20 hover:bg-tangerine-dark hover:text-white">
          {profile.email}
        </a>
        <div className="mt-6 flex justify-center gap-6 text-sm font-semibold text-emerald-100">
          <a href={profile.github} {...ext} className="hover:text-white">GitHub ↗</a>
          <a href={profile.linkedin} {...ext} className="hover:text-white">LinkedIn ↗</a>
          <a href={profile.resume} download className="hover:text-white">Resume ↓</a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="bg-emerald-950 py-6 text-center text-xs text-emerald-200/70">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </>
  )
}
