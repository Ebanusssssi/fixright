import { services } from '../data/content'
import { ServiceIcon } from './icons'
import { Eyebrow, SectionTitle, container } from './ui'

function ServiceCard({ service }) {
  return (
    <article className="flex flex-col gap-[18px] rounded-[18px] border border-white/[0.08] bg-panel p-7">
      <div className="flex size-[52px] items-center justify-center rounded-[14px] bg-accent text-navy">
        <ServiceIcon name={service.icon} />
      </div>
      <h3 className="text-[22px] font-bold">{service.title}</h3>
      <ul className="flex grow list-disc flex-col gap-1.5 pl-[18px] text-[15px] text-muted">
        {service.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {service.price ? (
        <div className="flex items-baseline justify-between border-t border-white/[0.08] pt-4">
          <span className="font-display text-[26px] text-accent">{service.price}</span>
          <span className="text-[12px] text-muted">{service.priceLabel}</span>
        </div>
      ) : (
        <div className="border-t border-white/[0.08] pt-4 text-[13px] text-muted">{service.note}</div>
      )}
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className={`pt-28 pb-[104px] ${container}`}>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <div>
          <Eyebrow>SERVICES</Eyebrow>
          <SectionTitle className="mt-2.5">What I fix</SectionTitle>
        </div>
        <p className="max-w-[460px] text-muted">
          Small jobs are a fixed call-out plus materials. Larger jobs are quoted upfront after a quick look or a few
          photos.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {services.map((s) => (
          <ServiceCard key={s.title} service={s} />
        ))}
      </div>
    </section>
  )
}
