import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { Field, FieldError, FormEnd, FormSent } from './Form'
import { useApiForm } from '../hooks/useApiForm'
import { api } from '../lib/api'

const EMPTY = { rating: 0, name: '', comment: '' }
const SCORES = [1, 2, 3, 4, 5]
const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function Stars({ value }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className="inline-flex gap-0.5 text-cherry">
      {SCORES.map((n) => <Star key={n} className="size-5" fill={n <= Math.round(value) ? 'currentColor' : 'none'} aria-hidden="true" />)}
    </span>
  )
}

function ReviewForm({ slug }) {
  const form = useApiForm('/reviews', EMPTY, { place: slug })
  const { rating } = form.values

  if (form.status === 'sent') {
    return (
      <FormSent title="Thank you for your review" again="Write another" onAgain={form.reset}>
        It will appear here once we have read it.
      </FormSent>
    )
  }
  return (
    <form {...form.formProps} className="space-y-6 rounded-[10px] bg-mist p-6 md:p-8">
      <h3 className="t-item">Write a review</h3>
      <fieldset aria-describedby={form.errors.rating ? 'rating-error' : undefined}>
        <legend className="label">Your rating</legend>
        <div className="-ml-2 flex">
          {SCORES.map((n) => (
            <label key={n} className="grid size-11 cursor-pointer place-items-center rounded-full text-cherry has-focus-visible:outline-2 has-focus-visible:outline-cherry">
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                aria-invalid={Boolean(form.errors.rating)}
                onChange={() => form.set('rating', n)}
                className="sr-only"
              />
              <Star className="size-7" fill={n <= rating ? 'currentColor' : 'none'} aria-hidden="true" />
              <span className="sr-only">{n} {n === 1 ? 'star' : 'stars'}</span>
            </label>
          ))}
        </div>
        <FieldError id="rating-error">{form.errors.rating}</FieldError>
      </fieldset>
      <Field label="Name" type="text" autoComplete="name" {...form.field('name')} />
      <Field label="Your review" multiline rows={4} {...form.field('comment')} />
      <FormEnd form={form} label="Send review" note="Your name and review will be public once we have read them." />
    </form>
  )
}

/** Approved reviews of one place and a form to add one. Hidden without a backend. */
function Reviews({ slug }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    let current = true
    api(`/reviews?place=${slug}`).then((result) => current && setData(result)).catch(() => {})
    return () => {
      current = false
    }
  }, [slug])

  if (!data) return null

  return (
    <section className="wrap section-tight grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="t-section">Visitor reviews</h2>
        {data.count > 0 ? (
          <>
            <p className="mt-3 flex flex-wrap items-center gap-3 text-muted">
              <Stars value={data.average} />
              {data.average} from {data.count} {data.count === 1 ? 'review' : 'reviews'}
            </p>
            <ul className="mt-6">
              {data.reviews.map((review) => (
                <li key={review.id} className="border-t border-line py-6">
                  <Stars value={review.rating} />
                  <p className="t-body mt-2 max-w-[64ch] whitespace-pre-line wrap-anywhere">{review.comment}</p>
                  <p className="mt-2 text-[0.9375rem] text-muted">{review.name}, {DATE.format(new Date(review.date))}</p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="t-lead mt-3 text-muted">Been here? Be the first to write one.</p>
        )}
      </div>
      <div className="lg:col-span-5"><ReviewForm slug={slug} /></div>
    </section>
  )
}

export default Reviews
