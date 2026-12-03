import { useState } from 'react'
import { contact, serviceOptions } from '../data/content'

const labelCls = 'flex flex-col gap-1.5 text-[11px] font-bold tracking-[1px] text-label'
const fieldCls =
  'rounded-[10px] border border-field-border bg-field text-[15px] tracking-normal text-navy focus:outline-2 focus:outline-offset-1 focus:outline-accent'

export default function QuoteForm() {
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const name = (d.get('name') || '').trim()
    const phone = (d.get('phone') || '').trim()
    if (!name || !phone) {
      setError('Please add your name and phone number.')
      return
    }
    setError('')
    const area = d.get('area')
    const message = d.get('message')
    const text =
      'Hi Edward! Quote request from the website.\n' +
      'Name: ' + name + '\nPhone: ' + phone +
      (area ? '\nArea: ' + area : '') +
      '\nJob: ' + d.get('service') +
      (message ? '\nDetails: ' + message : '')
    window.open(`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <form
      id="quote"
      noValidate
      onSubmit={handleSubmit}
      className="flex min-w-[280px] flex-[0_1_420px] flex-col gap-3.5 rounded-[18px] bg-white p-7 text-navy shadow-[0_30px_60px_rgba(0,0,0,0.35)] max-[480px]:p-[22px]"
    >
      <h2 className="mb-1 font-display text-[30px] font-normal tracking-[0.5px]">REQUEST A QUOTE</h2>

      <label className={labelCls}>
        FULL NAME
        <input type="text" name="name" required className={`h-11 px-3.5 ${fieldCls}`} />
      </label>

      <div className="flex flex-wrap gap-3">
        <label className={`flex-[1_1_150px] ${labelCls}`}>
          PHONE
          <input type="tel" name="phone" required className={`h-11 px-3.5 ${fieldCls}`} />
        </label>
        <label className={`flex-[1_1_110px] ${labelCls}`}>
          AREA
          <input type="text" name="area" placeholder="e.g. D8, Swords" className={`h-11 px-3.5 ${fieldCls}`} />
        </label>
      </div>

      <label className={labelCls}>
        WHAT DO YOU NEED?
        <select name="service" className={`h-11 px-3 ${fieldCls}`}>
          {serviceOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>

      <label className={labelCls}>
        MESSAGE
        <textarea
          name="message"
          rows={3}
          placeholder="Tell me about the job — photos help on WhatsApp"
          className={`resize-y px-3.5 py-3 ${fieldCls}`}
        />
      </label>

      <button
        type="submit"
        className="min-h-[52px] cursor-pointer rounded-full border-0 bg-accent text-[14px] font-extrabold tracking-[0.5px] text-navy"
      >
        SEND MY REQUEST
      </button>

      <p className="m-0 text-center text-[12px] text-label">
        Detailed quote before work starts, no hidden fees. Or call{' '}
        <a href={contact.tel} className="font-bold whitespace-nowrap text-navy underline">
          {contact.phone}
        </a>
      </p>

      <p role="status" className="m-0 text-center text-[13px] font-semibold text-error">
        {error}
      </p>
    </form>
  )
}
