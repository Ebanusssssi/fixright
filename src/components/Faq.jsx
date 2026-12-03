import { useId, useState } from 'react'
import { areas, contact, faqs } from '../data/content'
import { Eyebrow, SectionTitle, container } from './ui'

function FaqItem({ item, open, onToggle }) {
  const id = useId()
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-3.5 text-left text-[17px] font-semibold text-text"
      >
        {item.q}
        <span aria-hidden="true" className="shrink-0 font-display text-[26px] text-accent">
          {open ? '−' : '+'}
        </span>
      </button>
      {open && (
        <p id={id} className="pr-10 pb-5 text-muted">
          {item.call ? (
            <>
              {item.a}{' '}
              <a href={contact.tel} className="text-accent underline hover:text-accent-hover">
                {contact.phoneIntl}
              </a>{' '}
              {item.after}
            </>
          ) : (
            item.a
          )}
        </p>
      )}
    </div>
  )
}

export default function Faq() {
  const [openSet, setOpenSet] = useState(() => new Set([0]))

  function toggle(i) {
    setOpenSet((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  return (
    <section id="faq" className="bg-deep">
      <div className={`flex flex-wrap gap-14 py-[104px] ${container}`}>
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <Eyebrow>AREAS</Eyebrow>
          <SectionTitle>Where I work</SectionTitle>
          <p className="text-muted">
            Dublin City and surrounding areas. Same-day visits when possible — call for urgent jobs.
          </p>
          <div className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <span key={a} className="rounded-full border border-white/[0.18] px-4 py-2 text-[14px] font-semibold">
                {a}
              </span>
            ))}
            <span className="rounded-full border border-white/[0.18] px-4 py-2 text-[14px] font-semibold text-muted">
              &amp; nearby
            </span>
          </div>
        </div>

        <div className="min-w-0 flex-[1_1_560px]">
          <Eyebrow className="mb-4">FAQ</Eyebrow>
          <div className="flex flex-col border-t border-white/10">
            {faqs.map((f, i) => (
              <FaqItem key={f.q} item={f} open={openSet.has(i)} onToggle={() => toggle(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
