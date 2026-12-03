import { contact, work } from '../data/content'
import { Eyebrow, SectionTitle, container } from './ui'

export default function Work() {
  return (
    <section id="work" className="bg-deep">
      <div className={`py-[104px] ${container}`}>
        <div className="mb-11 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div>
            <Eyebrow>OUR WORK</Eyebrow>
            <SectionTitle className="mt-2.5">Recent jobs</SectionTitle>
          </div>
          <a href={contact.instagram} className="text-[14px] font-bold tracking-[0.5px] text-accent no-underline">
            MORE ON INSTAGRAM →
          </a>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {work.map((w) => (
            <figure key={w.caption} className="relative aspect-[10/11] overflow-hidden rounded-2xl">
              <img src={w.src} alt={w.alt} loading="lazy" className="block size-full object-cover" />
              <figcaption className="absolute right-3 bottom-3 left-3 rounded-xl bg-[rgba(10,13,16,0.82)] px-3.5 py-2.5 text-[14px] font-semibold">
                {w.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
