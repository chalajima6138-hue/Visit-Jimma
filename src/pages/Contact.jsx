import PageHero from '../components/PageHero'
import Button from '../components/Button'
import { Field, FormEnd, FormSent } from '../components/Form'
import { useApiForm } from '../hooks/useApiForm'

const EMPTY = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const form = useApiForm('/messages', EMPTY)

  return (
    <>
      <PageHero
        title="Contact"
        description="Ask a question, correct something, or offer a photo."
        breadcrumbs={[{ label: 'Contact' }]}
      />
      <section className="wrap section-tight grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {form.status === 'sent' ? (
            <FormSent title="Your message was sent" again="Write another message" onAgain={form.reset}>
              We will reply to your email.
            </FormSent>
          ) : (
            <form {...form.formProps} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name" type="text" autoComplete="name" {...form.field('name')} />
                <Field label="Email" type="email" autoComplete="email" {...form.field('email')} />
              </div>
              <Field label="Subject" type="text" {...form.field('subject')} />
              <Field label="Message" multiline rows={6} {...form.field('message')} />
              <FormEnd form={form} label="Send message" note="We use your details only to answer you." />
            </form>
          )}
        </div>
        <div className="self-start rounded-[10px] bg-mist p-7 lg:col-span-4 lg:col-start-9">
          <h2 className="t-item">Planning a trip?</h2>
          <p className="mt-2 leading-relaxed text-muted">Choose your places and dates, and we will reply with help.</p>
          <Button variant="outline" to="/plan-a-trip" className="mt-5">Request a trip</Button>
        </div>
      </section>
    </>
  )
}

export default Contact
