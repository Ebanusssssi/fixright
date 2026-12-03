import heroImg from '../assets/hero-edward.jpg'
import { hours, promises } from '../data/content'
import { CheckIcon } from './icons'
import { Eyebrow, SectionTitle, container } from './ui'

export default function About() {
  return (
    <section id="about" className="bg-deep">
      <div className={`flex flex-wrap items-stretch gap-14 py-[104px] ${container}`}>
        <div className="relative min-h-[440px] min-w-0 flex-[1_1_380px] overflow-hidden rounded-[20px]">
          <img
            src={heroImg}
            alt="Edward at work with a drill"
            className="absolute inset-0 size-full object-cover object-[70%_20%]"
          />
          <div className="absolute bottom-4 left-4 flex flex-col gap-1 rounded-[14px] bg-white px-[18px] py-3.5 text-[14px] text-navy">
            <b className="font-display text-[18px] font-normal tracking-[0.5px]">WORKING HOURS</b>
            {hours.map((h) => (
              <span key={h.days} className={h.muted ? 'text-label' : undefined}>
                {h.days} · {h.time}
              </span>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
          <Eyebrow>ABOUT ME</Eyebrow>
          <SectionTitle>Hi, I’m Edward</SectionTitle>
          <p className="text-[17px] text-soft">
            Your reliable Dublin handyman with 5+ years of experience across small repairs and home improvements. I’m
            known for tidy, on-time work and clear communication from quote to clean-up.
          </p>
          <p className="text-muted">
            I bring the right tools and materials so the job is done safely and efficiently — often in a single
            visit. Based in Dublin, I cover nearby areas and can offer evening or Saturday slots by arrangement.
          </p>
          <ul className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-x-6 gap-y-4">
            {promises.map((p) => (
              <li key={p.title} className="flex gap-3">
                <CheckIcon size={22} strokeWidth={2.6} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <b>{p.title}</b>
                  <br />
                  <span className="text-[14px] text-muted">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
