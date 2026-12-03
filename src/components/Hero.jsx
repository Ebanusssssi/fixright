import heroImg from '../assets/hero-edward.jpg'
import { contact, heroChecks, navLinks } from '../data/content'
import { ArrowIcon, ChatIcon, CheckIcon, PhoneIcon } from './icons'
import QuoteForm from './QuoteForm'
import { LogoMark, container } from './ui'

function Header() {
  return (
    <div className={`relative flex flex-wrap items-center justify-between gap-x-8 gap-y-[18px] py-[22px] ${container}`}>
      <a href="#top" aria-label="Fix Right — home" className="flex items-center gap-3 text-white no-underline">
        <LogoMark />
        <span className="flex flex-col leading-none">
          <span className="font-display text-[26px] tracking-[1px]">FIX RIGHT</span>
          <span className="mt-1 text-[10px] font-bold tracking-[3px] text-accent">HANDYMAN SERVICE</span>
        </span>
      </a>

      <nav
        aria-label="Main"
        className="flex flex-wrap gap-x-7 gap-y-2 text-[13px] font-semibold tracking-[1px] max-[820px]:hidden"
      >
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="text-light no-underline hover:text-accent">
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href={contact.tel}
        className="flex min-h-11 items-center gap-2.5 rounded-full bg-accent py-1.5 pr-[18px] pl-1.5 text-[13px] font-extrabold tracking-[0.5px] text-navy no-underline"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-navy text-white">
          <PhoneIcon />
        </span>
        CALL {contact.phone}
      </a>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img src={heroImg} alt="" className="absolute inset-0 size-full object-cover object-[70%_30%]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,13,16,0.96)_0%,rgba(10,13,16,0.86)_42%,rgba(10,13,16,0.55)_100%)]" />

      <Header />

      <div className={`relative flex flex-wrap items-center gap-12 pt-14 pb-[88px] ${container}`}>
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[26px]">
          <div className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[1px] text-soft">
            <span className="size-2 rounded-full bg-accent" />
            DUBLIN &amp; SURROUNDING AREAS · 5+ YEARS EXPERIENCE
          </div>

          <h1 className="font-display text-[clamp(52px,7vw,96px)] leading-[0.98] font-normal tracking-[0.5px] uppercase">
            Small repairs.
            <br />
            Big solutions.
            <br />
            <span className="text-accent">Done right.</span>
          </h1>

          <p className="max-w-[540px] text-[18px] text-soft">
            Furniture assembly, TV mounting, basic plumbing and electrical, painting and garden jobs — usually done
            in a single visit. I bring my own tools and materials, and keep it tidy from quote to clean-up.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#quote"
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-accent px-6 text-[14px] font-extrabold tracking-[0.5px] text-navy no-underline"
            >
              REQUEST A QUOTE <ArrowIcon />
            </a>
            <a
              href={contact.whatsapp}
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/[0.22] bg-white/10 px-6 text-[14px] font-bold tracking-[0.5px] text-white no-underline"
            >
              <ChatIcon /> WHATSAPP ME
            </a>
          </div>

          <div className="flex flex-wrap gap-x-[26px] gap-y-2.5 text-[13px] font-semibold tracking-[0.5px] text-light">
            {heroChecks.map((c) => (
              <span key={c} className="flex items-center gap-2">
                <CheckIcon className="text-accent" />
                {c}
              </span>
            ))}
          </div>
        </div>

        <QuoteForm />
      </div>
    </section>
  )
}
