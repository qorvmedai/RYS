import { useEffect, useRef, useState } from 'react'

/* ─── Registration URL ─── */
const REGISTRATION_URL = 'https://wa.link/qzggyr'

/* ─── Types ─── */
interface EvidenceItem {
  src: string
  alt: string
  badge: string
  title: string
  caption: string
  aspectClass: string
}

/* ─── Intersection Observer hook for reliable fade-in animations ─── */
function useFadeIn() {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

/* ─── Reusable CTA Button ─── */
function CTAButton({
  id,
  label = 'REGISTER FOR FREE',
  className = '',
  small = false,
}: {
  id: string
  label?: string
  className?: string
  small?: boolean
}) {
  return (
    <a
      id={id}
      href={REGISTRATION_URL}
      className={`cta-button ${small ? 'cta-button-sm' : ''} ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{label}</span>
      <svg
        width={small ? 15 : 18}
        height={small ? 15 : 18}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  )
}

/* ─── Section wrapper with fade-in ─── */
function FadeSection({
  id,
  children,
  className = '',
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useFadeIn()
  return (
    <section id={id} ref={ref} className={`fade-in-section ${className}`}>
      {children}
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   STICKY NAVBAR & SCROLL PROGRESS
   ═══════════════════════════════════════════════════ */
function Navbar({ scrollProgress }: { scrollProgress: number }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { href: '#story', label: 'The Story' },
    { href: '#problem', label: 'The Problem' },
    { href: '#curriculum', label: "What You'll Learn" },
    { href: '#audience', label: "Who It's For" },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E8E2D8]/80">
      {/* Scroll progress bar */}
      <div
        className="h-[2.5px] bg-gradient-to-r from-[#B88B4A] via-[#D4A449] to-[#B88B4A] transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-8 h-8 rounded-lg bg-[#17243A] text-[#D4A449] font-heading font-extrabold text-sm flex items-center justify-center shadow-sm group-hover:bg-[#223352] transition-colors">
            R
          </span>
          <div className="leading-none">
            <span className="font-heading font-extrabold text-primary text-sm sm:text-[0.9375rem] tracking-[0.06em] block">
              READ YOUR SALES
            </span>
            <span className="text-[0.65rem] font-medium text-secondary tracking-wider uppercase hidden sm:block">
              WhatsApp Status Series
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.875rem] font-medium text-secondary hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <CTAButton id="cta-nav" label="Join Free" small className="hidden sm:inline-flex" />
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E8E2D8] text-primary hover:bg-[#FAF7F2] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8E2D8] bg-white px-5 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-[0.9375rem] font-medium text-primary/85 hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <CTAButton id="cta-mobile-menu" label="REGISTER FOR FREE" />
          </div>
        </div>
      )}
    </header>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 1 — HERO + INTERACTIVE STATUS PREVIEW
   ═══════════════════════════════════════════════════ */
const STATUS_PREVIEWS = [
  {
    id: '01',
    tag: 'Day 01 • Diagnosis',
    title: '“How much?” → Instant Silence',
    excerpt:
      'When a prospect asks for your price and ghosts, price is rarely the first issue. Something happened earlier in the interaction that shaped how they judged the value.',
    takeaway: 'Spot the hidden friction before quoting price.',
  },
  {
    id: '02',
    tag: 'Day 02 • Process vs. Outcome',
    title: 'Why Outcomes Hide the Real Cause',
    excerpt:
      'A missed sale only tells you what happened at the finish line. Your selling process reveals why the prospect hesitated, doubted, or quietly backed out.',
    takeaway: 'Stop changing strategies blindly without reading the signal.',
  },
  {
    id: '03',
    tag: 'Day 03 • Buyer Psychology',
    title: 'Guide Buying Decisions Intentionally',
    excerpt:
      'Trust is built in how you frame the problem, answer unspoken fears, and guide the conversation — not by chasing another copywriting hack.',
    takeaway: 'Turn casual enquiries into informed buying clarity.',
  },
]

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = STATUS_PREVIEWS[activeSlide]

  return (
    <section id="hero" className="relative overflow-hidden bg-warm-subtle hero-grid">
      {/* Decorative glows */}
      <div className="absolute -top-36 -right-24 w-[460px] h-[460px] rounded-full bg-gradient-to-bl from-[#B88B4A]/15 via-[#D4A449]/5 to-transparent glow-ring pointer-events-none" />
      <div className="absolute -bottom-28 -left-24 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-[#17243A]/[0.06] to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Copy & CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start mb-6">
              <span className="badge">
                <span className="w-2 h-2 rounded-full bg-[#B88B4A] animate-pulse inline-block" />
                Free WhatsApp Status Series • Nigeria
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-primary text-[1.9rem] sm:text-[2.5rem] lg:text-[3rem] leading-[1.15] tracking-tight mb-5">
              Understand what your selling process is{' '}
              <span className="relative inline-block">
                <span className="text-accent">REVEALING</span>
                <span className="absolute -bottom-1 left-0 right-0 h-[3.5px] bg-gradient-to-r from-[#B88B4A] to-[#D4A449] rounded-full" />
              </span>{' '}
              before you try another strategy.
            </h1>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-[#17243A]/[0.05] border border-[#17243A]/10 mb-5">
              <span className="font-heading font-extrabold text-primary text-sm tracking-[0.08em]">
                READ YOUR SALES
              </span>
              <span className="text-[#B88B4A]" aria-hidden="true">•</span>
              <span className="text-xs sm:text-[0.8125rem] font-semibold text-secondary uppercase tracking-wider">
                Educational Series
              </span>
            </div>

            <p className="text-primary/80 text-[1rem] sm:text-[1.125rem] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              A Free WhatsApp Status Series for{' '}
              <strong className="font-semibold text-primary">
                Nigerian Digital Product Sellers
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-primary">
                Affiliate Marketers
              </strong>{' '}
              who want consistent sales clarity instead of guessing what went wrong.
            </p>

            {/* Primary + Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <CTAButton id="cta-hero" />
              <a href="#curriculum" className="cta-secondary w-full sm:w-auto">
                <span>See What You&apos;ll Learn</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>
            </div>

            {/* Format Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-[0.8125rem] font-medium text-secondary">
              <span className="inline-flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                100% Free to Join
              </span>
              <span className="inline-flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Delivered on WhatsApp Status
              </span>
              <span className="inline-flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Buyer Psychology + Process Clarity
              </span>
            </div>
          </div>

          {/* Right Column — Interactive WhatsApp Status Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              {/* Soft glow behind card */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#B88B4A]/20 via-transparent to-[#17243A]/15 blur-xl pointer-events-none" />

              <div className="relative rounded-2xl bg-[#17243A] text-white p-6 sm:p-7 shadow-2xl border border-white/10">
                {/* Status Progress Bars */}
                <div className="grid grid-cols-3 gap-1.5 mb-5" role="tablist" aria-label="Series preview slides">
                  {STATUS_PREVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSlide === idx}
                      onClick={() => setActiveSlide(idx)}
                      className="group py-1 text-left focus:outline-none"
                    >
                      <span
                        className={`block h-1 rounded-full transition-all duration-300 ${
                          idx === activeSlide
                            ? 'bg-[#D4A449]'
                            : idx < activeSlide
                            ? 'bg-[#B88B4A]/65'
                            : 'bg-white/20 group-hover:bg-white/35'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Header inside card */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A449] to-[#96702E] flex items-center justify-center font-heading font-extrabold text-white text-sm shadow">
                      RYS
                    </div>
                    <div>
                      <p className="font-heading font-bold text-sm text-white leading-tight">
                        READ YOUR SALES
                      </p>
                      <p className="text-[0.725rem] text-[#D4A449] font-medium">
                        {slide.tag}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-[0.6875rem] font-semibold tracking-wider uppercase text-white/80">
                    Preview
                  </span>
                </div>

                {/* Slide Body */}
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-5 mb-5 min-h-[175px] flex flex-col justify-between">
                  <div>
                    <h2 className="font-heading font-bold text-lg text-white mb-2.5 leading-snug">
                      {slide.title}
                    </h2>
                    <p className="text-white/75 text-[0.9rem] leading-relaxed">
                      {slide.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-[#D4A449] font-medium">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                    <span>{slide.takeaway}</span>
                  </div>
                </div>

                {/* Interactive Slide Selector */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {STATUS_PREVIEWS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`px-2.5 py-1 rounded-md text-xs font-heading font-semibold transition-colors ${
                          activeSlide === idx
                            ? 'bg-[#B88B4A] text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        {item.id}
                      </button>
                    ))}
                  </div>
                  <span className="text-[0.75rem] text-white/55">
                    Tap 01–03 to preview
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   REALITY CHECK BANNER
   ═══════════════════════════════════════════════════ */
function RealityCheckStrip() {
  const symptoms = [
    {
      label: 'Pattern 01',
      text: 'Someone asks for your product’s price — and stops responding.',
    },
    {
      label: 'Pattern 02',
      text: 'Prospects show interest and promise to buy, yet never pay.',
    },
    {
      label: 'Pattern 03',
      text: 'You keep jumping to new strategies without knowing what actually failed.',
    },
  ]

  return (
    <section className="bg-navy-deep text-white py-10 sm:py-12 border-y border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <p className="font-heading font-bold text-sm uppercase tracking-[0.12em] text-[#D4A449]">
            Does this happen in your DMs?
          </p>
          <p className="text-xs sm:text-sm text-white/65">
            If yes, the missing piece may not be another course.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {symptoms.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/[0.05] border border-white/10 p-4 sm:p-5 hover:border-[#B88B4A]/50 transition-colors"
            >
              <span className="text-[0.6875rem] font-heading font-bold uppercase tracking-widest text-[#D4A449] block mb-1.5">
                {item.label}
              </span>
              <p className="text-sm sm:text-[0.9375rem] text-white/85 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 2 & 3 — FOUNDER'S STORY + VISUAL EVIDENCE
   ═══════════════════════════════════════════════════ */
const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    src: '/images/evidence-earnings.jpg',
    alt: 'Early Stakecut affiliate dashboard showing $8.35 total earnings',
    badge: 'Early Affiliate Dashboard',
    title: 'Where the struggle started',
    caption: 'My Stakecut dashboard during the period I kept buying skills without understanding my selling process.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/images/evidence-courses.jpg',
    alt: 'Google Drive folder showing more than 20 purchased digital courses and ebooks',
    badge: '20+ Courses & Ebooks',
    title: 'Course after course, still stuck',
    caption: 'A folder of paid bootcamps, playbooks, and courses acquired over three years looking for the “missing tactic.”',
    aspectClass: 'aspect-[4/3]',
  },
]

function StoryAndEvidence({
  onSelectEvidence,
}: {
  onSelectEvidence: (item: EvidenceItem) => void
}) {
  return (
    <FadeSection id="story" className="bg-white py-20 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Story Editorial Block */}
        <div className="max-w-[700px] mx-auto mb-16">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.14em] text-accent block mb-3">
            The Backstory
          </span>
          <div className="accent-line mb-5" />
          <h2 className="font-heading font-bold text-primary text-[1.5rem] sm:text-[1.9rem] md:text-[2.25rem] leading-snug mb-8">
            I Bought More Than 20 Courses Because I Thought I Needed Another Skill.
          </h2>

          <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/85 leading-[1.85]">
            <p>
              Mehnnnn, when I started affiliate marketing on Stakecut.com three years ago, I thought I knew what I needed to make sales.
            </p>
            <p>I thought I needed copywriting, so I paid for a bootcamp.</p>
            <p>
              Later, I thought I needed to learn how to package my knowledge and sell it. So, I bought another course.
            </p>
            <p className="font-semibold text-primary">And another.</p>
            <p>
              Within three years, I had acquired more than 20 paid courses and ebooks because I kept thinking there was another skill I needed.
            </p>
            <p className="font-semibold text-primary">
              But I eventually realised something.
            </p>
            <p>
              One of the reasons I wasn&apos;t getting consistent wins 💰 was that I hadn&apos;t properly understood the skills involved in marketing…
            </p>
          </div>
        </div>

        {/* Visual Evidence Showcase */}
        <div
          id="evidence"
          className="rounded-2xl bg-warm border border-[#E8E2D8] p-6 sm:p-10 mb-16"
        >
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="badge mb-3">Real Receipts • Zero Hype</span>
            <h3 className="font-heading font-bold text-primary text-xl sm:text-2xl">
              See for yourself 👇👇
            </h3>
            <p className="text-secondary text-sm sm:text-[0.9375rem] mt-2">
              Tap either screenshot to view the full uncropped image.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EVIDENCE_ITEMS.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => onSelectEvidence(item)}
                className="stagger-child group text-left rounded-2xl bg-white border border-[#E8E2D8] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#B88B4A] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#B88B4A]"
              >
                <div className="bg-[#17243A] px-4 py-2.5 flex items-center justify-between">
                  <span className="text-[0.7rem] font-heading font-bold uppercase tracking-wider text-[#D4A449]">
                    {item.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[0.7rem] text-white/75 group-hover:text-white">
                    Zoom
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" />
                      <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
                    </svg>
                  </span>
                </div>

                {/* Uncropped container using object-contain on dark matte */}
                <div className={`w-full ${item.aspectClass} bg-[#111827] flex items-center justify-center p-3 overflow-hidden`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain rounded-md transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-5">
                  <h4 className="font-heading font-bold text-primary text-base mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-secondary text-sm leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Founder's Realisation */}
        <div className="max-w-[700px] mx-auto">
          <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/85 leading-[1.85]">
            <p>
              I began writing sales copy that injects trust into a frustrated and hopeless market. I developed my own unique writing voice and started using my experiences and personal story in how I communicate with people.
            </p>
            <p>
              Today, after spending 2–3 hours a day for two days creating an offer, promoting it has become much easier than when I started three years ago.
            </p>
            <p>And that made me reconsider something:</p>

            <div className="pull-quote py-5 px-6 my-8">
              <p className="font-heading font-bold text-primary text-[1.125rem] sm:text-[1.25rem] leading-relaxed">
                What if the answer isn&apos;t always another course or strategy?
              </p>
            </div>

            <p className="font-semibold text-primary text-[1.0625rem] sm:text-[1.125rem] leading-relaxed">
              What if, instead of focusing only on your sales results, you need to understand what&apos;s happening within your selling process?
            </p>
          </div>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 5 — THE PROBLEM (OUTCOMES VS PROCESS)
   ═══════════════════════════════════════════════════ */
function TheProblem() {
  return (
    <FadeSection id="problem" className="bg-warm py-20 sm:py-24 border-y border-[#E8E2D8]/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-[700px] mx-auto">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.14em] text-accent block mb-3">
            The Real Bottleneck
          </span>
          <div className="accent-line mb-5" />
          <h2 className="font-heading font-bold text-primary text-[1.5rem] sm:text-[1.9rem] md:text-[2.25rem] leading-snug mb-8">
            Your Sales Outcomes Don&apos;t Tell You the Whole Story.
          </h2>

          <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/85 leading-[1.85]">
            <p>Someone asks for your product&apos;s price and stops responding.</p>
            <p>
              Another person shows interest, asks questions and promises to buy, but the purchase never happens.
            </p>
            <p>
              When this keeps happening, it&apos;s easy to conclude that you need better leads, a different approach or another strategy.
            </p>
            <p className="font-semibold text-primary">
              But here&apos;s something worth considering:
            </p>
          </div>
        </div>

        {/* High-Contrast Callout */}
        <div className="max-w-[760px] mx-auto my-10 rounded-2xl bg-[#17243A] text-white p-7 sm:p-10 shadow-xl border-l-4 border-[#D4A449] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#B88B4A]/10 pointer-events-none" />
          <p className="relative font-heading font-semibold text-white text-[1.125rem] sm:text-[1.3rem] leading-relaxed">
            While you&apos;re paying attention to whether these prospects eventually buy, how much attention are you paying to what happens throughout your interactions with them?
          </p>
        </div>

        {/* Comparison Grid: Outcomes vs Process */}
        <div className="max-w-[760px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 my-10">
          <div className="rounded-xl bg-white border border-[#E8E2D8] p-6">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-secondary block mb-2">
              What Sales Outcomes Show
            </span>
            <p className="font-heading font-bold text-primary text-lg mb-2">
              Only WHAT happened
            </p>
            <p className="text-secondary text-sm leading-relaxed">
              &ldquo;They didn&apos;t buy.&rdquo; &ldquo;They ghosted after price.&rdquo; Looking only at the result pushes you to guess and scrap things that weren&apos;t broken.
            </p>
          </div>

          <div className="rounded-xl bg-white border-2 border-[#B88B4A]/60 p-6 shadow-sm">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-accent-dark block mb-2">
              What Your Process Reveals
            </span>
            <p className="font-heading font-bold text-primary text-lg mb-2">
              WHY it happened
            </p>
            <p className="text-primary/80 text-sm leading-relaxed">
              Examining your selling interactions shows whether the friction was price perception, an unspoken doubt, timing, or how trust was built.
            </p>
          </div>
        </div>

        <div className="max-w-[700px] mx-auto space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/85 leading-[1.85]">
          <p>
            Do you actually understand why those prospects didn&apos;t buy? Was it the price, a concern they never mentioned, their financial situation or something else entirely?
          </p>
          <p className="font-semibold text-primary">
            A sales outcome tells you what happened, not necessarily why it happened.
          </p>
          <p>
            And if you don&apos;t examine the experiences behind those outcomes, you could make decisions based on assumptions and change something that wasn&apos;t the problem in the first place.
          </p>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 6 & 7 — INTRODUCTION + LEARNING OUTCOMES
   ═══════════════════════════════════════════════════ */
const OUTCOMES = [
  {
    num: '01',
    title: 'Understand your selling process',
    desc: "Recognise how different stages of your selling process contribute to a prospect's buying experience.",
    icon: (
      <path d="M9 17H7A5 5 0 0 1 7 7h2m6 0h2a5 5 0 1 1 0 10h-2m-7-5h8" />
    ),
  },
  {
    num: '02',
    title: "Understand your prospects' behaviour",
    desc: 'Recognise the psychological factors that influence their interest, questions, concerns, objections and buying decisions.',
    icon: (
      <>
        <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
        <path d="M9 21h6" />
      </>
    ),
  },
  {
    num: '03',
    title: 'Learn to influence buying behaviour',
    desc: "Understand how your communication and actions can influence prospects' willingness to buy and their movement through the selling interaction.",
    icon: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 10h8M8 14h5" />
      </>
    ),
  },
  {
    num: '04',
    title: 'Make more intentional selling decisions',
    desc: 'Apply psychological understanding to improve how you communicate, respond and guide prospects towards informed buying decisions.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="#B88B4A" />
      </>
    ),
  },
]

const SERIES_STEPS = [
  {
    step: 'Step 01',
    title: 'Tap Register For Free',
    desc: 'Click any registration button on this page to open the WhatsApp onboarding link.',
  },
  {
    step: 'Step 02',
    title: 'Connect & Save Contact',
    desc: 'Follow the quick prompt so WhatsApp Status updates from the series appear on your feed.',
  },
  {
    step: 'Step 03',
    title: 'Read & Apply Daily',
    desc: 'Digest short, focused lessons on your WhatsApp Status and apply them directly to your next buyer chat.',
  },
]

function CurriculumSection() {
  return (
    <FadeSection id="curriculum" className="bg-white py-20 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Intro Block */}
        <div className="max-w-[740px] mx-auto text-center mb-14">
          <span className="badge mb-4">Introducing the Series</span>
          <h2 className="font-heading font-extrabold text-primary text-[1.65rem] sm:text-[2.15rem] md:text-[2.4rem] leading-tight mb-5">
            That&apos;s Why I Created{' '}
            <span className="text-accent">READ YOUR SALES</span>.
          </h2>
          <p className="text-primary/80 text-[1rem] sm:text-[1.125rem] leading-[1.8]">
            READ YOUR SALES is a{' '}
            <strong className="font-semibold text-primary">FREE educational WhatsApp Status Series</strong>{' '}
            designed to help digital product sellers and affiliate marketers examine their selling experiences, understand what their selling process may be revealing, and make more informed decisions about improving it.
          </p>
        </div>

        {/* Learning Outcomes */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="accent-line mb-4" />
              <h3 className="font-heading font-bold text-primary text-2xl sm:text-[1.85rem]">
                What Will You Learn?
              </h3>
            </div>
            <p className="text-secondary text-sm sm:text-base max-w-md">
              By the end of READ YOUR SALES, you&apos;ll be better equipped to:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {OUTCOMES.map((o) => (
              <div key={o.num} className="outcome-card stagger-child">
                <span className="outcome-number">{o.num}</span>
                <div className="w-11 h-11 rounded-xl bg-[#FAF7F2] border border-[#E8E2D8] flex items-center justify-center mb-5">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B88B4A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {o.icon}
                  </svg>
                </div>
                <h4 className="font-heading font-bold text-primary text-[1.0625rem] sm:text-[1.15rem] mb-2.5 pr-10">
                  {o.title}
                </h4>
                <p className="text-secondary text-[0.9375rem] leading-relaxed">
                  {o.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-warm border border-[#E8E2D8] p-6 sm:p-8">
            <p className="text-[0.975rem] sm:text-[1.0625rem] text-primary/85 leading-[1.85]">
              The goal isn&apos;t simply to help you understand why prospects behave the way they do. It&apos;s to help you understand how your selling process influences their experiences, decisions and willingness to buy, so you can become more intentional about how you communicate and guide buying interactions.
            </p>
          </div>
        </div>

        {/* How It Works 3-Step Strip */}
        <div className="rounded-2xl bg-[#17243A] text-white p-7 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-heading font-bold uppercase tracking-[0.14em] text-[#D4A449] block mb-1.5">
                Simple Delivery
              </span>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                How the WhatsApp Status Series Works
              </h3>
            </div>
            <CTAButton id="cta-mid" label="Register Free Now" small />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERIES_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-white/[0.06] border border-white/10 p-5"
              >
                <span className="inline-block text-xs font-heading font-bold uppercase tracking-wider text-[#D4A449] mb-2">
                  {item.step}
                </span>
                <h4 className="font-heading font-bold text-base text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-white/75 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 8 — TARGET AUDIENCE
   ═══════════════════════════════════════════════════ */
function TargetAudience() {
  return (
    <FadeSection id="audience" className="bg-warm py-20 sm:py-24 border-t border-[#E8E2D8]/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.14em] text-accent block mb-3">
            Who It&apos;s Built For
          </span>
          <h2 className="font-heading font-bold text-primary text-[1.5rem] sm:text-[1.9rem] md:text-[2.2rem] leading-snug">
            Is This for You?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Digital Product Sellers */}
          <div className="audience-card stagger-child">
            <div className="w-[52px] h-[52px] rounded-xl bg-[#FAF7F2] border border-[#E8E2D8] flex items-center justify-center mb-5">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-primary text-[1.125rem] sm:text-[1.25rem] mb-3 tracking-wide uppercase">
              Digital Product Sellers
            </h3>
            <p className="text-secondary text-[0.95rem] leading-relaxed mb-5">
              You sell ebooks, online courses, templates, guides and other digital products.
            </p>
            <ul className="space-y-2 text-sm text-primary/80">
              <li className="flex items-start gap-2">
                <span className="text-[#B88B4A] font-bold">✓</span>
                <span>Understand why prospects stall between enquiry and payment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#B88B4A] font-bold">✓</span>
                <span>Communicate offer value without sounding desperate</span>
              </li>
            </ul>
          </div>

          {/* Affiliate Marketers */}
          <div className="audience-card stagger-child">
            <div className="w-[52px] h-[52px] rounded-xl bg-[#FAF7F2] border border-[#E8E2D8] flex items-center justify-center mb-5">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-primary text-[1.125rem] sm:text-[1.25rem] mb-3 tracking-wide uppercase">
              Affiliate Marketers
            </h3>
            <p className="text-secondary text-[0.95rem] leading-relaxed mb-5">
              You promote other people&apos;s digital products to earn commissions from successful sales.
            </p>
            <ul className="space-y-2 text-sm text-primary/80">
              <li className="flex items-start gap-2">
                <span className="text-[#B88B4A] font-bold">✓</span>
                <span>Build real buyer trust even in skeptical markets</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#B88B4A] font-bold">✓</span>
                <span>Diagnose leaks in your DM &amp; status conversations</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center text-primary font-heading font-semibold text-[1rem] sm:text-[1.0625rem] mt-10">
          If you belong to either group, READ YOUR SALES is for you.
        </p>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   FAQ ACCORDION
   ═══════════════════════════════════════════════════ */
const FAQS = [
  {
    q: 'Is READ YOUR SALES really 100% free?',
    a: 'Yes. Joining the WhatsApp Status Series is completely free. There is no registration fee to access the series.',
  },
  {
    q: 'How does a WhatsApp Status Series work?',
    a: 'Once you tap "Register For Free" and connect via the WhatsApp link, you simply view the short educational slides posted on WhatsApp Status — no heavy apps, Zoom links, or complicated portals needed.',
  },
  {
    q: 'Is this another get-rich-quick or “magic script” promise?',
    a: 'No. READ YOUR SALES focuses on helping you understand your actual selling process and buyer psychology so you stop making blind guesses and start improving how you guide real prospects.',
  },
  {
    q: 'Who will get the most value from this series?',
    a: 'Nigerian digital product sellers (ebooks, courses, templates, guides) and affiliate marketers who already talk to prospects or promote offers and want clearer, more consistent sales decisions.',
  },
]

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <FadeSection id="faq" className="bg-white py-20 sm:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-heading font-bold uppercase tracking-[0.14em] text-accent block mb-3">
            Quick Answers
          </span>
          <h2 className="font-heading font-bold text-primary text-[1.5rem] sm:text-[1.9rem] md:text-[2.15rem]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.q}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-[#B88B4A] bg-[#FAF7F2]/60'
                    : 'border-[#E8E2D8] bg-white hover:border-[#D4C4A8]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-heading font-bold text-primary text-[0.975rem] sm:text-[1.0625rem]">
                    {item.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#B88B4A] text-white rotate-45'
                        : 'bg-[#FAF7F2] text-primary border border-[#E8E2D8]'
                    }`}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-secondary text-[0.9375rem] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 9 — FINAL CALL TO ACTION
   ═══════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <FadeSection id="register" className="bg-brown-deep relative overflow-hidden py-20 sm:py-24">
      <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[#B88B4A]/10 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#17243A]/40 blur-2xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D4A449]/30 text-[#D4A449] font-heading font-bold text-xs uppercase tracking-[0.12em] mb-6">
          Free Access • Instant WhatsApp Entry
        </span>

        <h2 className="font-heading font-extrabold text-white text-[1.65rem] sm:text-[2.15rem] md:text-[2.5rem] leading-tight mb-6">
          Before You Try Another Strategy...
        </h2>

        <p className="text-white/80 text-[1rem] sm:text-[1.1rem] leading-[1.8] mb-5 max-w-2xl mx-auto">
          Understand your selling process, recognise the opportunities to influence your prospects&apos; buying behaviour, and become more intentional about how you guide their buying decisions.
        </p>

        <p className="text-white/85 text-[1rem] sm:text-[1.1rem] leading-[1.8] mb-10 max-w-xl mx-auto">
          Join{' '}
          <span className="font-heading font-bold text-[#D4A449]">READ YOUR SALES</span>,{' '}
          a FREE WhatsApp Status Series for Digital Product Sellers and Affiliate Marketers.
        </p>

        <div className="flex flex-col items-center gap-4">
          <CTAButton id="cta-final" />
          <p className="text-xs text-white/55">
            Direct WhatsApp access • Takes less than 30 seconds to join
          </p>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-[#140E06] text-white/60 py-10 border-t border-white/10 pb-24 sm:pb-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="font-heading font-bold text-[#D4A449] text-sm tracking-[0.12em] mb-1">
            READ YOUR SALES
          </p>
          <p className="text-xs text-white/55">
            A free WhatsApp Status Series for Nigerian Digital Product Sellers &amp; Affiliate Marketers.
          </p>
        </div>

        <a
          href="#hero"
          className="text-xs font-heading font-semibold uppercase tracking-wider text-white/65 hover:text-[#D4A449] transition-colors"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════
   LIGHTBOX MODAL FOR EVIDENCE SCREENSHOTS
   ═══════════════════════════════════════════════════ */
function EvidenceModal({
  item,
  onClose,
}: {
  item: EvidenceItem | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!item) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full rounded-2xl bg-[#17243A] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div>
            <span className="text-[0.6875rem] font-heading font-bold uppercase tracking-wider text-[#D4A449] block">
              {item.badge}
            </span>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              {item.title}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="bg-[#0B1120] p-4 flex items-center justify-center max-h-[72vh]">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[65vh] w-auto object-contain rounded-lg"
          />
        </div>

        <div className="px-5 py-3.5 bg-[#17243A] text-white/80 text-xs sm:text-sm">
          {item.caption}
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   APP — MAIN COMPOSITION
   ═══════════════════════════════════════════════════ */
export default function App() {
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showStickyCta, setShowStickyCta] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0
      setScrollProgress(pct)
      setShowStickyCta(scrollTop > 480)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrollProgress={scrollProgress} />
      <main>
        <Hero />
        <RealityCheckStrip />
        <StoryAndEvidence onSelectEvidence={setSelectedEvidence} />
        <TheProblem />
        <CurriculumSection />
        <TargetAudience />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />

      {/* Mobile Sticky CTA Bar */}
      {showStickyCta && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E8E2D8] px-4 py-3 shadow-[0_-8px_24px_rgba(23,36,58,0.1)] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-heading font-extrabold text-primary text-xs tracking-wider truncate">
              READ YOUR SALES
            </p>
            <p className="text-[0.7rem] text-secondary truncate">
              Free WhatsApp Status Series
            </p>
          </div>
          <CTAButton id="cta-sticky-mobile" label="Join Free" small />
        </div>
      )}

      <EvidenceModal
        item={selectedEvidence}
        onClose={() => setSelectedEvidence(null)}
      />
    </div>
  )
}
