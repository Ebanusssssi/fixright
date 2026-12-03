import { reviews } from '../data/content'
import { Eyebrow, SectionTitle, container } from './ui'

export default function Reviews() {
  return (
    <section id="reviews" className={`py-[104px] ${container}`}>
      <Eyebrow>REVIEWS</Eyebrow>
      <SectionTitle className="mt-2.5 mb-11">What Dublin says</SectionTitle>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col gap-4 rounded-[18px] border border-white/[0.08] bg-panel p-7"
          >
            <span aria-hidden="true" className="font-display text-[56px] leading-[0.6] text-accent">
              “
            </span>
            <blockquote className="grow text-[18px]">{r.text}</blockquote>
            <figcaption className="text-[14px]">
              <b>{r.name}</b> <span className="text-muted">· {r.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
