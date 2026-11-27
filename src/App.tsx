import { useEffect, useRef } from 'react'

/* ─── Registration URL placeholder ─── */
const REGISTRATION_URL = '#REGISTRATION_LINK'

/* ─── Intersection Observer hook for fade-in animations ─── */
function useFadeIn() {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

/* ─── Reusable CTA Button ─── */
function CTAButton({ id }: { id: string }) {
  return (
    <a
      id={id}
      href={REGISTRATION_URL}
      className="cta-button"
      target="_blank"
      rel="noopener noreferrer"
    >
      REGISTER FOR FREE
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  )
}

/* ─── Section wrapper with fade-in ─── */
function FadeSection({ children, className = '', tag = 'section' }: {
  children: React.ReactNode
  className?: string
  tag?: 'section' | 'div'
}) {
  const ref = useFadeIn()
  const Tag = tag
  return (
    <Tag ref={ref as React.Ref<HTMLElement>} className={`fade-in-section ${className}`}>
      {children}
    </Tag>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 1 — HERO
   ═══════════════════════════════════════════════════ */
function Hero() {
  return (
    <section id="hero" className="relative bg-white overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-[#B88B4A]/[0.04] to-transparent rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-[#17243A]/[0.02] to-transparent rounded-full translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="relative max-w-[720px] mx-auto px-5 sm:px-8 pt-20 sm:pt-28 md:pt-36 pb-16 sm:pb-24 text-center">
        {/* Accent marker */}
        <div className="flex justify-center mb-8">
          <div className="accent-line" />
        </div>

        {/* Main headline */}
        <h1 className="font-heading font-extrabold text-primary text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] leading-[1.2] tracking-tight mb-6">
          Understand what your selling process is{' '}
          <span className="text-accent">REVEALING</span>{' '}
          <span className="inline-block">😲</span>{' '}
          before you try another strategy.
        </h1>

        {/* Brand title */}
        <div className="mb-5">
          <span className="font-heading font-extrabold text-primary text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] tracking-[0.04em] block">
            READ YOUR SALES
          </span>
        </div>

        {/* Subtitle */}
        <p className="font-heading font-semibold text-secondary text-[0.8125rem] sm:text-[0.9375rem] tracking-[0.12em] uppercase mb-10 max-w-[540px] mx-auto leading-relaxed">
          A Free WhatsApp Status Series for Nigerian Digital Product Sellers and Affiliate Marketers.
        </p>

        {/* CTA */}
        <CTAButton id="cta-hero" />
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 2 — FOUNDER'S PERSONAL STORY
   ═══════════════════════════════════════════════════ */
function FounderStory() {
  return (
    <FadeSection className="bg-off-white">
      <div className="max-w-[680px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="accent-line mb-6" />
        <h2 className="font-heading font-bold text-primary text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] leading-snug mb-10">
          I Bought More Than 20 Courses Because I Thought I Needed Another Skill.
        </h2>

        <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8]">
          <p>
            Mehnnnn, when I started affiliate marketing on Stakecut.com three years ago, I thought I knew what I needed to make sales.
          </p>
          <p>
            I thought I needed copywriting, so I paid for a bootcamp.
          </p>
          <p>
            Later, I thought I needed to learn how to package my knowledge and sell it. So, I bought another course.
          </p>
          <p>And another.</p>
          <p>
            Within three years, I had acquired more than 20 paid courses and ebooks because I kept thinking there was another skill I needed.
          </p>
          <p>But I eventually realised something.</p>
          <p>
            One of the reasons I wasn't getting consistent wins{' '}
            <span className="inline-block">💰</span> was that I hadn't properly understood the skills involved in marketing…
          </p>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 3 — VISUAL EVIDENCE
   ═══════════════════════════════════════════════════ */
function VisualEvidence() {
  return (
    <FadeSection className="bg-white">
      <div className="max-w-[800px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <h3 className="font-heading font-bold text-primary text-[1.125rem] sm:text-[1.25rem] mb-8 text-center">
          See for yourself <span className="inline-block">👇👇</span>
        </h3>

        {/* Evidence images — white bg (earnings) first, then dark bg (courses) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {/* IMAGE 1: Stakecut earnings dashboard (white background) */}
          <div className="image-placeholder rounded-sm aspect-[9/16] sm:aspect-[9/16] max-h-[520px] mx-auto w-full">
            <img
              src="/images/evidence-earnings.jpg"
              alt="Affiliate earnings dashboard showing real results"
              className="rounded-sm"
              loading="lazy"
            />
          </div>

          {/* IMAGE 2: Course folders list (dark background) */}
          <div className="image-placeholder rounded-sm aspect-[9/16] sm:aspect-[9/16] max-h-[520px] mx-auto w-full">
            <img
              src="/images/evidence-courses.jpg"
              alt="Collection of purchased digital courses and ebooks"
              className="rounded-sm"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 4 — FOUNDER'S REALISATION
   ═══════════════════════════════════════════════════ */
function FounderRealisation() {
  return (
    <FadeSection className="bg-off-white">
      <div className="max-w-[680px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8]">
          <p>
            I began writing sales copy that injects trust into a frustrated and hopeless market. I developed my own unique writing voice and started using my experiences and personal story in how I communicate with people.
          </p>
          <p>
            Today, after spending 2–3 hours a day for two days creating an offer, promoting it has become much easier than when I started three years ago.
          </p>
          <p>And that made me reconsider something:</p>
          <div className="pull-quote py-2 my-6">
            <p className="font-heading font-semibold text-primary text-[1.0625rem] sm:text-[1.1875rem] leading-relaxed">
              What if the answer isn't always another course or strategy?
            </p>
          </div>
          <p className="font-medium text-primary">
            What if, instead of focusing only on your sales results, you need to understand what's happening within your selling process?
          </p>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 5 — THE PROBLEM
   ═══════════════════════════════════════════════════ */
function TheProblem() {
  return (
    <FadeSection className="bg-white">
      <div className="max-w-[680px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="accent-line mb-6" />
        <h2 className="font-heading font-bold text-primary text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] leading-snug mb-10">
          Your Sales Outcomes Don't Tell You the Whole Story.
        </h2>

        <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8]">
          <p>
            Someone asks for your product's price and stops responding.
          </p>
          <p>
            Another person shows interest, asks questions and promises to buy, but the purchase never happens.
          </p>
          <p>
            When this keeps happening, it's easy to conclude that you need better leads, a different approach or another strategy.
          </p>
          <p>But here's something worth considering:</p>
        </div>

        {/* Prominent callout */}
        <div className="my-10 py-8 px-6 sm:px-8 bg-primary/[0.03] border-l-[3px] border-accent">
          <p className="font-heading font-semibold text-primary text-[1.0625rem] sm:text-[1.1875rem] leading-relaxed">
            while you're paying attention to whether these prospects eventually buy, how much attention are you paying to what happens throughout your interactions with them?
          </p>
        </div>

        <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8]">
          <p>
            Do you actually understand why those prospects didn't buy? Was it the price, a concern they never mentioned, their financial situation or something else entirely?
          </p>
          <p>
            A sales outcome tells you what happened, not necessarily why it happened.
          </p>
          <p>
            And if you don't examine the experiences behind those outcomes, you could make decisions based on assumptions and change something that wasn't the problem in the first place.
          </p>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 6 — INTRODUCTION TO READ YOUR SALES
   ═══════════════════════════════════════════════════ */
function Introduction() {
  return (
    <FadeSection className="bg-off-white">
      <div className="max-w-[680px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="accent-line mb-6" />
        <h2 className="font-heading font-bold text-primary text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] leading-snug mb-10">
          That's Why I Created{' '}
          <span className="text-accent">READ YOUR SALES</span>.
        </h2>

        <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8]">
          <p>
            READ YOUR SALES is a FREE educational WhatsApp Status Series designed to help digital product sellers and affiliate marketers examine their selling experiences, understand what their selling process may be revealing, and make more informed decisions about improving it.
          </p>
        </div>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 7 — LEARNING OUTCOMES
   ═══════════════════════════════════════════════════ */
function LearningOutcomes() {
  const outcomes = [
    {
      num: '01',
      title: 'Understand your selling process',
      desc: 'Recognise how different stages of your selling process contribute to a prospect\'s buying experience.',
    },
    {
      num: '02',
      title: 'Understand your prospects\' behaviour',
      desc: 'Recognise the psychological factors that influence their interest, questions, concerns, objections and buying decisions.',
    },
    {
      num: '03',
      title: 'Learn to influence buying behaviour',
      desc: 'Understand how your communication and actions can influence prospects\' willingness to buy and their movement through the selling interaction.',
    },
    {
      num: '04',
      title: 'Make more intentional selling decisions',
      desc: 'Apply psychological understanding to improve how you communicate, respond and guide prospects towards informed buying decisions.',
    },
  ]

  return (
    <FadeSection className="bg-white">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="accent-line mb-6" />
        <h2 className="font-heading font-bold text-primary text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] leading-snug mb-4">
          What Will You Learn?
        </h2>
        <p className="text-secondary text-[1rem] sm:text-[1.0625rem] mb-12 max-w-[600px]">
          By the end of READ YOUR SALES, you'll be better equipped to:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {outcomes.map((o) => (
            <div key={o.num} className="outcome-card">
              <span className="outcome-number">{o.num}</span>
              <h3 className="font-heading font-bold text-primary text-[1.0625rem] sm:text-[1.125rem] mb-3 pr-10">
                {o.title}
              </h3>
              <p className="text-secondary text-[0.9375rem] sm:text-[1rem] leading-relaxed">
                {o.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#e8eaed]">
          <p className="text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8]">
            The goal isn't simply to help you understand why prospects behave the way they do. It's to help you understand how your selling process influences their experiences, decisions and willingness to buy, so you can become more intentional about how you communicate and guide buying interactions.
          </p>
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
    <FadeSection className="bg-off-white">
      <div className="max-w-[800px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="accent-line mb-6" />
        <h2 className="font-heading font-bold text-primary text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] leading-snug mb-12">
          Is This for You?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {/* Digital Product Sellers */}
          <div className="audience-card">
            <div className="mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-primary text-[1.125rem] sm:text-[1.25rem] mb-3 tracking-wide uppercase">
              Digital Product Sellers
            </h3>
            <p className="text-secondary text-[0.9375rem] sm:text-[1rem] leading-relaxed">
              You sell ebooks, online courses, templates, guides and other digital products.
            </p>
          </div>

          {/* Affiliate Marketers */}
          <div className="audience-card">
            <div className="mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B88B4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
              </svg>
            </div>
            <h3 className="font-heading font-bold text-primary text-[1.125rem] sm:text-[1.25rem] mb-3 tracking-wide uppercase">
              Affiliate Marketers
            </h3>
            <p className="text-secondary text-[0.9375rem] sm:text-[1rem] leading-relaxed">
              You promote other people's digital products to earn commissions from successful sales.
            </p>
          </div>
        </div>

        <p className="text-center text-primary/80 text-[1rem] sm:text-[1.0625rem] mt-10 font-medium">
          If you belong to either group, READ YOUR SALES is for you.
        </p>
      </div>
    </FadeSection>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 9 — FINAL CALL TO ACTION
   ═══════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <FadeSection className="bg-white">
      <div className="max-w-[680px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="accent-line mb-6" />
        <h2 className="font-heading font-bold text-primary text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] leading-snug mb-10">
          Before You Try Another Strategy...
        </h2>

        <div className="space-y-5 text-[1rem] sm:text-[1.0625rem] text-primary/90 leading-[1.8] mb-12">
          <p>
            Understand your selling process, recognise the opportunities to influence your prospects' buying behaviour, and become more intentional about how you guide their buying decisions.
          </p>
          <p>
            Join{' '}
            <span className="font-heading font-bold text-accent">READ YOUR SALES</span>,
            a FREE WhatsApp Status Series for Digital Product Sellers and Affiliate Marketers.
          </p>
        </div>

        <div className="text-center sm:text-left">
          <CTAButton id="cta-final" />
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
    <footer className="bg-primary text-white/60 py-8">
      <div className="max-w-[880px] mx-auto px-5 sm:px-8 text-center">
        <p className="font-heading font-bold text-white/90 text-[0.875rem] tracking-[0.1em] mb-2">
          READ YOUR SALES
        </p>
        <p className="text-[0.8125rem]">
          A free WhatsApp Status Series for Digital Product Sellers &amp; Affiliate Marketers.
        </p>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════
   APP — MAIN COMPOSITION
   ═══════════════════════════════════════════════════ */
export default function App() {
  /* Scroll-to-top on load */
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen">
      <Hero />
      <FounderStory />
      <VisualEvidence />
      <FounderRealisation />
      <TheProblem />
      <Introduction />
      <LearningOutcomes />
      <TargetAudience />
      <FinalCTA />
      <Footer />
    </div>
  )
}
