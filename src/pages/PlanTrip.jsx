import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { Field, FieldError, FormEnd, FormSent } from '../components/Form'
import { useApiForm } from '../hooks/useApiForm'
import { ALL_DESTINATIONS } from '../data/destinations'

const EMPTY = { places: [], arrival: '', days: '3', people: '2', name: '', email: '', notes: '' }
const GROUPS = ['Jimma City', 'Jimma Zone'].map((scope) => [scope, ALL_DESTINATIONS.filter((d) => d.scope === scope)])
const LEGEND = 't-item font-display'

function PlanTrip() {
  const [params] = useSearchParams()
  const asked = ALL_DESTINATIONS.find((d) => d.slug === params.get('place'))
  const form = useApiForm('/trips', { ...EMPTY, places: asked ? [asked.slug] : [] })
  const { places } = form.values

  const toggle = (slug) =>
    form.set('places', places.includes(slug) ? places.filter((item) => item !== slug) : [...places, slug])

  return (
    <>
      <PageHero
        title="Request a trip"
        description="Tell us where and when. We will write back by email."
        breadcrumbs={[{ label: 'Request a trip' }]}
      />
      <section className="wrap section-tight">
        {form.status === 'sent' ? (
          <FormSent title="Your trip request is in" again="Request another trip" onAgain={form.reset}>
            We will read it and reply to your email. Nothing is booked or paid yet.
          </FormSent>
        ) : (
          <form {...form.formProps} className="max-w-5xl space-y-12">
            <fieldset aria-describedby={form.errors.places ? 'places-error' : undefined}>
              <legend className={LEGEND}>Where would you like to go?</legend>
              <FieldError id="places-error">{form.errors.places}</FieldError>
              {GROUPS.map(([scope, list]) => (
                <div key={scope} role="group" aria-label={scope} className="mt-5">
                  <p className="font-semibold">{scope}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {list.map((place) => (
                      <label
                        key={place.slug}
                        className="inline-flex min-h-11 cursor-pointer items-center rounded-[22px] border border-line px-4 py-1.5 text-[0.9375rem] font-medium transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cherry"
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={places.includes(place.slug)}
                          aria-invalid={Boolean(form.errors.places)}
                          onChange={() => toggle(place.slug)}
                        />
                        {place.name}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>

            <fieldset>
              <legend className={LEGEND}>When, and how many of you?</legend>
              <div className="mt-5 grid gap-6 sm:grid-cols-3">
                <Field label="Arrival date" type="date" {...form.field('arrival')} />
                <Field label="Days" type="number" inputMode="numeric" min={1} max={60} {...form.field('days')} />
                <Field label="People" type="number" inputMode="numeric" min={1} max={100} {...form.field('people')} />
              </div>
            </fieldset>

            <fieldset>
              <legend className={LEGEND}>Who should we reply to?</legend>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <Field label="Name" type="text" autoComplete="name" {...form.field('name')} />
                <Field label="Email" type="email" autoComplete="email" {...form.field('email')} />
                <div className="sm:col-span-2">
                  <Field label="Anything else? (optional)" multiline rows={4} {...form.field('notes')} />
                </div>
              </div>
            </fieldset>

            <FormEnd form={form} label="Send request" note="We use your details only to answer this request." />
          </form>
        )}
      </section>
    </>
  )
}

export default PlanTrip
