import { contact } from '../data/content'
import { container } from './ui'

export default function CallToAction() {
  return (
    <section className="bg-accent text-navy">
      <div className={`flex flex-wrap items-center justify-between gap-x-12 gap-y-7 py-[72px] ${container}`}>
        <div className="min-w-0 flex-[1_1_520px]">
          <h2 className="font-display text-[clamp(40px,5vw,64px)] leading-none font-normal uppercase">
            Got a job that needs fixing?
          </h2>
          <p className="mt-3 text-[18px] font-medium">
            Send a few photos and get a clear quote — usually the same day.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={contact.tel}
            className="inline-flex min-h-[54px] items-center rounded-full bg-navy px-[26px] text-[14px] font-extrabold tracking-[0.5px] text-white no-underline"
          >
            CALL {contact.phone}
          </a>
          <a
            href={contact.whatsapp}
            className="inline-flex min-h-[54px] items-center rounded-full border-2 border-navy px-[26px] text-[14px] font-extrabold tracking-[0.5px] text-navy no-underline"
          >
            WHATSAPP ME
          </a>
        </div>
      </div>
    </section>
  )
}
