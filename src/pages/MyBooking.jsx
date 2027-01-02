import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import { Field, FormEnd } from '../components/Form'
import { useApiForm } from '../hooks/useApiForm'
import { ALL_DESTINATIONS } from '../data/destinations'

const STATUS = {
  waiting: ['Waiting for us to confirm', 'We have your booking and will answer it soon.'],
  confirmed: ['Confirmed', 'Your trip is on. See you in Jimma.'],
  declined: ['Not possible this time', 'We cannot take this booking. You can choose other dates or places.'],
}
const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const placeName = (slug) => ALL_DESTINATIONS.find((d) => d.slug === slug)?.name ?? slug

const focusIt = (el) => el?.focus()

function Booking({ booking, onAgain }) {
  const [title, text] = STATUS[booking.status]
  const facts = [
    ['Booking number', booking.code],
    ['Places', booking.places.map(placeName).join(', ')],
    ['Arrival', DATE.format(new Date(booking.arrival))],
    ['Length', booking.days === 1 ? '1 day' : `${booking.days} days`],
    ['Group', booking.people === 1 ? '1 person' : `${booking.people} people`],
  ]
  return (
    <div ref={focusIt} tabIndex={-1} role="status" className="max-w-3xl rounded-[10px] bg-mist p-7 outline-none md:p-9">
      <h2 className="t-section">{title}</h2>
      <p className="t-body mt-3 text-muted">{text}</p>
      {booking.reply && <p className="t-body mt-5 whitespace-pre-line border-t border-ink/15 pt-5 wrap-anywhere">{booking.reply}</p>}
      <dl className="mt-6 border-t border-ink/15">
        {facts.map(([term, detail]) => (
          <div key={term} className="grid gap-x-8 border-b border-ink/15 py-3 sm:grid-cols-[11rem_1fr]">
            <dt className="font-semibold">{term}</dt>
            <dd className="text-muted">{detail}</dd>
          </div>
        ))}
      </dl>
      <Button variant="outline" className="mt-7" onClick={onAgain}>Check another booking</Button>
    </div>
  )
}

function MyBooking() {
  const [params] = useSearchParams()
  const form = useApiForm('/bookings/find', { code: params.get('code') ?? '', email: '' })

  return (
    <>
      <PageHero
        title="Check a booking"
        description="Enter your booking number and the email you booked with."
        breadcrumbs={[{ label: 'Check a booking' }]}
      />
      <section className="wrap section-tight">
        {form.status === 'sent' ? (
          <Booking booking={form.result.booking} onAgain={form.reset} />
        ) : (
          <form {...form.formProps} className="max-w-xl space-y-6">
            <Field label="Booking number" type="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} {...form.field('code')} />
            <Field label="Email" type="email" autoComplete="email" {...form.field('email')} />
            <FormEnd form={form} label="Check booking" />
          </form>
        )}
      </section>
    </>
  )
}

export default MyBooking
