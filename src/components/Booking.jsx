import { useState } from 'react'
import { booking, restaurant } from '../content.js'

function toISO(d) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function prettyDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const empty = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: booking.timeSlots[0] ?? '',
  guests: '2',
  notes: '',
}

export default function Booking() {
  const [today] = useState(() => toISO(new Date()))
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [doneMessage, setDoneMessage] = useState('')

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Please tell us your name.'
    if (form.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a phone number.'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'That email looks incorrect.'
    if (!form.date) {
      e.date = 'Please choose a date.'
    } else if (form.date < today) {
      e.date = 'That date has already passed.'
    } else {
      const [y, m, d] = form.date.split('-').map(Number)
      if (booking.closedDays.includes(new Date(y, m - 1, d).getDay())) {
        e.date = 'We are closed on that day. Please pick another.'
      }
    }
    return e
  }

  const summary = () =>
    [
      `Table request — ${restaurant.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      `Date: ${prettyDate(form.date)}`,
      `Time: ${form.time}`,
      `Guests: ${form.guests}`,
      form.notes && `Notes: ${form.notes}`,
    ]
      .filter(Boolean)
      .join('\n')

  async function onSubmit(e) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    try {
      if (booking.formEndpoint) {
        const res = await fetch(booking.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, message: summary() }),
        })
        if (!res.ok) throw new Error('Request failed')
        setDoneMessage(
          `Thank you, ${form.name.split(' ')[0]}. We have your request for ${prettyDate(form.date)} at ${form.time} and will confirm shortly.`,
        )
      } else if (booking.whatsapp) {
        window.open(
          `https://wa.me/${booking.whatsapp}?text=${encodeURIComponent(summary())}`,
          '_blank',
          'noopener',
        )
        setDoneMessage('WhatsApp has opened with your details. Press send to finish your request.')
      } else {
        const subject = encodeURIComponent(`Table request — ${prettyDate(form.date)}`)
        window.location.href = `mailto:${restaurant.email}?subject=${subject}&body=${encodeURIComponent(summary())}`
        setDoneMessage('Your email app has opened with your details. Press send to finish your request.')
      }
      setStatus('done')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="book" className="section">
      <div className="container container--narrow">
        <header className="section__head">
          <p className="eyebrow">Join us</p>
          <h2>Reserve a Table</h2>
        </header>

        {booking.whatsapp && status !== 'done' && (
          <p className="book__quick">
            Prefer to chat?{' '}
            <a href={`https://wa.me/${booking.whatsapp}`} target="_blank" rel="noreferrer">
              Book on WhatsApp
            </a>{' '}
            or call {restaurant.phone}.
          </p>
        )}

        {status === 'done' ? (
          <div className="notice notice--ok" role="status">
            <p>{doneMessage}</p>
            <button className="btn btn--ghost" onClick={() => setStatus('idle')}>
              Make another booking
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" value={form.name} onChange={set('name')} autoComplete="name" />
              {errors.name && <small className="error">{errors.name}</small>}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={set('phone')}
                autoComplete="tel"
              />
              {errors.phone && <small className="error">{errors.phone}</small>}
            </div>

            <div className="field field--wide">
              <label htmlFor="email">Email (optional)</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={set('email')}
                autoComplete="email"
              />
              {errors.email && <small className="error">{errors.email}</small>}
            </div>

            <div className="field">
              <label htmlFor="date">Date</label>
              <input id="date" type="date" min={today} value={form.date} onChange={set('date')} />
              {errors.date && <small className="error">{errors.date}</small>}
            </div>

            <div className="field">
              <label htmlFor="time">Time</label>
              <select id="time" value={form.time} onChange={set('time')}>
                {booking.timeSlots.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="field field--wide">
              <label htmlFor="guests">Guests</label>
              <select id="guests" value={form.guests} onChange={set('guests')}>
                {Array.from({ length: booking.maxPartySize }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </div>

            <div className="field field--wide">
              <label htmlFor="notes">Allergies or special occasion (optional)</label>
              <textarea id="notes" rows="3" value={form.notes} onChange={set('notes')} />
            </div>

            {status === 'error' && (
              <p className="notice notice--err field--wide" role="alert">
                Sorry, something went wrong. Please try again or call us on {restaurant.phone}.
              </p>
            )}

            <div className="field--wide form__submit">
              <button className="btn" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Request booking'}
              </button>
              <small className="form__note">{booking.note}</small>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
