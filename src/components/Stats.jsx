import { stats } from '../data/content'
import { container } from './ui'

export default function Stats() {
  return (
    <section className="border-t border-white/[0.08] bg-black">
      <div className={`grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7 py-9 ${container}`}>
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-display text-[48px] leading-none">
              {s.dash ? (
                <>
                  {s.value}
                  <span className="text-dim">–</span>
                  {s.after}
                </>
              ) : (
                <>
                  {s.value} <span className="text-dim">{s.suffix}</span>
                </>
              )}
            </div>
            <div className="mt-2 text-[12px] font-semibold tracking-[1px] text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
