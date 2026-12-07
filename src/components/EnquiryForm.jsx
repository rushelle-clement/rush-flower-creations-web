// Enquiry form that opens WhatsApp with the details filled in.
// Currently NOT shown on the site. To bring it back, import it in src/pages/Contact.jsx
// and place <EnquiryForm /> where you want it.
import { useState } from 'react'
import { Send } from 'lucide-react'
import Reveal from './Reveal'
import { business, whatsappLink } from '../config/business'

const eventTypes = ['Wedding', 'Garden wedding', 'Church event', 'Reception', 'Engagement / Homecoming', 'Birthday', 'Bouquet only', 'Other']
const empty = { name: '', phone: '', email: '', eventType: '', date: '', venue: '', message: '' }

const inputCls = 'mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-olive placeholder:text-text-light/60 transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20 focus:outline-none'

export default function EnquiryForm() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please enter your name.'
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.'
    setErrors(errs)
    if (Object.keys(errs).length) return

    const lines = [
      `Hello ${business.name}, I'd like to enquire about decorations.`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.eventType && `Event: ${form.eventType}`,
      form.date && `Date: ${form.date}`,
      form.venue && `Venue: ${form.venue}`,
      form.message && `\n${form.message}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
    setOpened(true)
  }

  return (
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="rounded-[30px] border border-border bg-white p-7 shadow-[0_30px_60px_-40px_rgba(63,66,40,.4)] md:p-10">
            <h2 className="text-3xl md:text-4xl">Send an enquiry</h2>
            <p className="mt-3 text-sm text-text-light">
              This opens WhatsApp with your details filled in — just press send. We only use your details to reply to your enquiry.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-olive">Name <span className="text-primary-dark">*</span>
                <input name="name" value={form.name} onChange={update} autoComplete="name" className={inputCls} aria-invalid={!!errors.name} aria-describedby="err-name" />
                {errors.name && <span id="err-name" className="mt-1 block text-xs text-red-700">{errors.name}</span>}
              </label>
              <label className="block text-sm font-medium text-olive">Phone <span className="text-primary-dark">*</span>
                <input name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" placeholder="07X XXX XXXX" className={inputCls} aria-invalid={!!errors.phone} aria-describedby="err-phone" />
                {errors.phone && <span id="err-phone" className="mt-1 block text-xs text-red-700">{errors.phone}</span>}
              </label>
              <label className="block text-sm font-medium text-olive sm:col-span-2">Email <span className="font-normal text-text-light">(optional)</span>
                <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" className={inputCls} />
              </label>
              <label className="block text-sm font-medium text-olive">Event type
                <select name="eventType" value={form.eventType} onChange={update} className={inputCls}>
                  <option value="">Select…</option>
                  {eventTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium text-olive">Event date
                <input name="date" type="date" value={form.date} onChange={update} className={inputCls} />
              </label>
              <label className="block text-sm font-medium text-olive sm:col-span-2">Venue
                <input name="venue" value={form.venue} onChange={update} placeholder="Church, hotel or location" className={inputCls} />
              </label>
              <label className="block text-sm font-medium text-olive sm:col-span-2">Tell us about your ideas
                <textarea name="message" rows={4} value={form.message} onChange={update} placeholder="Colours, theme, areas to decorate…" className={inputCls} />
              </label>
            </div>

            <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-primary-dark sm:w-auto">
              <Send className="h-4 w-4" /> Continue on WhatsApp
            </button>
            {opened && (
              <p role="status" className="mt-5 rounded-xl bg-sage/70 p-4 text-sm text-olive">
                WhatsApp should now be open with your message. Please press <strong>send</strong> there so we receive it.
                If it didn’t open, <a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">tap here</a>.
              </p>
            )}
          </form>
        </Reveal>
  )
}
