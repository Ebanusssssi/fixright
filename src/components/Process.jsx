import { steps } from '../data/content'
import { Eyebrow, SectionTitle, container } from './ui'

export default function Process() {
  return (
    <section id="process" className={`py-[104px] ${container}`}>
      <Eyebrow>HOW IT WORKS</Eyebrow>
      <SectionTitle className="mt-2.5 mb-11">Four simple steps</SectionTitle>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-2.5 border-t-[3px] border-accent pt-[22px]">
            <span className="font-display text-[44px] leading-none text-dim">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-[20px] font-bold">{s.title}</h3>
            <p className="text-[15px] text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
