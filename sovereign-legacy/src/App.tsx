type IconProps = { className?: string }

function Crest({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ecd7a3" />
          <stop offset="1" stopColor="#b8923f" />
        </linearGradient>
      </defs>
      <path
        d="M32 3 55 12V31C55 46 45 55.5 32 61 19 55.5 9 46 9 31V12L32 3Z"
        fill="#0b1410"
        stroke="url(#crestGold)"
        strokeWidth="2.5"
      />
      <path
        d="M23 40V24L32 33 41 24V40"
        stroke="url(#crestGold)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="47" r="2.2" fill="url(#crestGold)" />
    </svg>
  )
}

function Seal({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sealGlow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#21a97a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0b1410" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ecd7a3" />
          <stop offset="0.5" stopColor="#c9a96a" />
          <stop offset="1" stopColor="#b8923f" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#sealGlow)" />
      <circle cx="200" cy="200" r="150" stroke="url(#ring)" strokeWidth="1.5" opacity="0.5" />
      <circle cx="200" cy="200" r="120" stroke="url(#ring)" strokeWidth="1" opacity="0.35" />
      <g stroke="url(#ring)" strokeWidth="1" opacity="0.4">
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i / 60) * Math.PI * 2
          const r1 = 150
          const r2 = i % 5 === 0 ? 136 : 143
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * r1}
              y1={200 + Math.sin(a) * r1}
              x2={200 + Math.cos(a) * r2}
              y2={200 + Math.sin(a) * r2}
            />
          )
        })}
      </g>
      <g transform="translate(140 128) scale(1.85)">
        <path
          d="M32 3 55 12V31C55 46 45 55.5 32 61 19 55.5 9 46 9 31V12L32 3Z"
          fill="#0b1410"
          stroke="url(#ring)"
          strokeWidth="2"
        />
        <path
          d="M23 40V24L32 33 41 24V40"
          stroke="url(#ring)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="47" r="2" fill="url(#ring)" />
      </g>
    </svg>
  )
}

function Wordmark() {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <Crest className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="font-display text-lg tracking-wide text-gold-300">
        Sovereign <span className="text-gold-500">Legacy</span>
      </span>
    </a>
  )
}

const navLinks = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'How it works', href: '#how' },
  { label: 'Principles', href: '#principles' },
  { label: 'The Trust', href: '#vault' },
]

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Wordmark />
        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/60 transition-colors hover:text-gold-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#vault"
          className="rounded-full border border-gold-500/40 bg-gold-500/10 px-5 py-2 text-sm font-medium text-gold-200 backdrop-blur transition-all hover:border-gold-400/70 hover:bg-gold-500/20"
        >
          Establish your trust
        </a>
      </div>
    </header>
  )
}

const trust = [
  'Dead man’s switch',
  'Blind & encrypted',
  'Autonomous distribution',
  'Swiss subnet',
]

function Hero() {
  return (
    <section id="top" className="bg-aurora grain relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 lg:block">
        <Seal className="h-full w-full animate-floaty opacity-70" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-36">
        <div className="max-w-3xl">
          <div className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-200/90 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(74,222,154,0.6)]" />
            Blind inheritance trust · Internet Computer
          </div>

          <h1 className="animate-rise delay-1 font-display text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Your legacy,
            <br />
            <span className="text-gradient-gold animate-shimmer bg-[linear-gradient(110deg,#b8923f,45%,#ecd7a3,55%,#b8923f)] italic">
              sovereign forever.
            </span>
          </h1>

          <p className="animate-rise delay-2 mt-7 max-w-xl text-lg leading-relaxed text-white/70">
            Sovereign Legacy is a blind inheritance trust with a built-in dead man’s switch. Seal
            your assets and wishes on-chain, check in to prove you’re still here — and the moment
            you can’t, your legacy is distributed to your heirs. Privately, automatically, and
            answering to no one.
          </p>

          <div className="animate-rise delay-3 mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#vault"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-600 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_10px_40px_-10px_rgba(201,169,106,0.7)] transition-transform hover:-translate-y-0.5"
            >
              Establish your trust
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white/80 transition-colors hover:border-gold-400/50 hover:text-gold-200"
            >
              See how the switch works
            </a>
          </div>

          <div className="animate-rise delay-4 mt-14 flex flex-wrap gap-x-8 gap-y-3">
            {trust.map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-white/55">
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-gold-400" fill="none">
                  <path
                    d="M4 10.5 8 14.5 16 5.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  )
}

function Introduction() {
  return (
    <section id="introduction" className="relative border-t border-white/5 bg-ink-950 py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-gold-500/80">
          The introduction
        </p>
        <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
          Some things should outlive you — and none of them should depend on someone else.
        </h2>
        <div className="mx-auto mt-8 max-w-2xl space-y-6 text-lg leading-relaxed text-white/65">
          <p>
            For as long as there has been inheritance, it has leaned on intermediaries — a lawyer to
            hold the will, an executor to carry it out, a court to bless it, a custodian to keep the
            keys. Each one must be told what you have. Each one is a delay, a fee, a leak, a point of
            failure. And none of them are you.
          </p>
          <p>
            Sovereign Legacy replaces that chain of strangers with a single, incorruptible
            mechanism. You seal your assets, credentials, documents, and final words into a trust
            that lives on the Internet Computer. It is <span className="text-white/85">blind</span> —
            encrypted end to end, so no trustee, no company, not even we can see what it holds or
            whom it names.
          </p>
          <p>
            The trust runs on a <span className="text-white/85">dead man’s switch</span>. While you
            check in, it sleeps. When your check-ins stop — and only then — it wakes, verifies, and
            distributes exactly what you left to exactly the people you chose. No probate, no
            permission, no one standing between your intentions and the ones you love.
          </p>
          <p>
            That is what it means for a legacy to be sovereign: entirely yours while you live, and
            faithfully carried out the moment you cannot — watching over your word for as long as it
            takes.
          </p>
        </div>
      </div>
    </section>
  )
}

const steps = [
  {
    n: '01',
    title: 'Seal',
    body: 'Add assets, keys, documents, and instructions. Everything is encrypted on your device before it ever reaches the chain.',
  },
  {
    n: '02',
    title: 'Prove life',
    body: 'Check in on your own schedule — a tap, a signature. While you do, the trust stays dormant, sealed, and blind.',
  },
  {
    n: '03',
    title: 'The switch arms',
    body: 'Miss your check-ins past the grace period and the dead man’s switch arms, then fires — no court, no probate, no delay.',
  },
  {
    n: '04',
    title: 'Distribution',
    body: 'Each beneficiary receives exactly what you left them — autonomously, on-chain, with no intermediary in the middle.',
  },
]

function HowItWorks() {
  return (
    <section id="how" className="relative border-t border-white/5 bg-gradient-to-b from-ink-900 to-ink-950 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-gold-500/80">
            How it works
          </p>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            One switch, from your hands to theirs.
          </h2>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent lg:block" />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/30 bg-ink-950 font-display text-sm text-gold-300">
                {s.n}
              </div>
              <h3 className="font-display text-xl text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const principles = [
  {
    title: 'Dead man’s switch',
    body: 'Proof-of-life check-ins keep the trust asleep. Silence is the signal — miss them and distribution executes on its own.',
    glyph: 'M3 12h4l2-6 4 12 2-6h6',
  },
  {
    title: 'Blind by design',
    body: 'End-to-end encrypted on a Swiss subnet. No trustee, no company — not even us — can read what’s inside or who receives it.',
    glyph: 'M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z M3 3l18 18',
  },
  {
    title: 'Sovereign custody',
    body: 'You hold the keys and set the rules. The trust runs autonomously on the Internet Computer, beyond any gatekeeper’s reach.',
    glyph: 'M12 2 4 6v6c0 5 3.4 8.3 8 10 4.6-1.7 8-5 8-10V6l-8-4Z',
  },
  {
    title: 'Exact distribution',
    body: 'Time-locks and conditions hand each asset to the right heir at the right moment — precisely as you decreed.',
    glyph: 'M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM5 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM19 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM10.5 8.5 6.5 13.5M13.5 8.5l4 5',
  },
]

function Principles() {
  return (
    <section id="principles" className="relative border-t border-white/5 bg-ink-950 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-gold-500/80">
            Principles
          </p>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Built to answer to no one but you.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div
              key={p.title}
              className="group relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-white/5 to-transparent p-7 transition-colors hover:border-gold-500/30"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-300">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={p.glyph} />
                </svg>
              </div>
              <h3 className="font-display text-xl text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{p.body}</p>
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function VaultCta() {
  return (
    <section id="vault" className="bg-aurora grain relative overflow-hidden border-t border-white/5 py-28">
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Crest className="mx-auto mb-8 h-14 w-14 animate-floaty" />
        <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl">
          Arm the switch. Rest easy.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/65">
          Establish your blind trust today. It stays entirely in your hands — kept local until
          you’re ready to anchor it to the Swiss subnet on the Internet Computer, where it will
          keep watch for as long as it takes.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-gold-300 to-gold-600 px-8 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_10px_40px_-10px_rgba(201,169,106,0.7)] transition-transform hover:-translate-y-0.5"
          >
            Establish your trust →
          </a>
          <a
            href="#introduction"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-white/80 transition-colors hover:border-gold-400/50 hover:text-gold-200"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <Wordmark />
        <p className="text-xs text-white/35">
          Local build · destined for the Swiss subnet on the Internet Computer
        </p>
        <p className="text-xs text-white/35">© {new Date().getFullYear()} Sovereign Legacy</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <main className="min-h-screen bg-ink-950 font-sans">
      <Nav />
      <Hero />
      <Introduction />
      <HowItWorks />
      <Principles />
      <VaultCta />
      <Footer />
    </main>
  )
}
