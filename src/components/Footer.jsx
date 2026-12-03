import { contact, hours } from '../data/content'
import { LogoMark, container } from './ui'

const headingCls = 'text-[12px] tracking-[2px] text-muted'
const linkCls = 'text-white no-underline'

export default function Footer() {
  return (
    <footer className="bg-black">
      <div className={`grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8 pt-16 pb-8 ${container}`}>
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <LogoMark />
            <span className="font-display text-[26px] tracking-[1px]">FIX RIGHT</span>
          </div>
          <p className="text-[14px] text-muted">Small repairs, big solutions — Dublin &amp; surrounding areas.</p>
        </div>

        <div className="flex flex-col gap-2 text-[14px]">
          <b className={headingCls}>CONTACT</b>
          <a href={contact.tel} className={linkCls}>
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className={linkCls}>
            {contact.email}
          </a>
        </div>

        <div className="flex flex-col gap-2 text-[14px]">
          <b className={headingCls}>HOURS</b>
          {hours.map((h) => (
            <span key={h.days} className={h.muted ? 'text-muted' : undefined}>
              {h.muted ? `${h.days} ${h.time.toLowerCase()}` : `${h.days} ${h.time}`}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-2 text-[14px]">
          <b className={headingCls}>FOLLOW</b>
          <a href={contact.facebook} className={linkCls}>
            Facebook
          </a>
          <a href={contact.instagram} className={linkCls}>
            Instagram
          </a>
          <a href={contact.whatsappPlain} className={linkCls}>
            WhatsApp
          </a>
        </div>
      </div>

      <div
        className={`flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 pb-8 text-[13px] text-muted ${container}`}
      >
        <span>© Fix Right — Handyman Service, Dublin</span>
        <a href="#faq" className="text-muted underline">
          FAQ
        </a>
      </div>
    </footer>
  )
}
