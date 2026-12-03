import logo from '../assets/logo-shield.png'

export const container = 'mx-auto max-w-[1280px] px-8'

export function Eyebrow({ children, className = '' }) {
  return <div className={`text-[13px] font-bold tracking-[3px] text-accent ${className}`}>{children}</div>
}

export function SectionTitle({ children, className = '' }) {
  return (
    <h2
      className={`font-display text-[clamp(44px,5vw,64px)] font-normal leading-none uppercase ${className}`}
    >
      {children}
    </h2>
  )
}

export function LogoMark() {
  return <img src={logo} alt="Fix Right shield logo" className="h-[46px] w-10 object-contain" />
}
