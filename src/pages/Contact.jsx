import { useRef, useState } from 'react'
import PageHero from '../components/PageHero'
import Button from '../components/Button'

const EMPTY = { name: '', email: '', subject: '', message: '' }

function validate({ name, email, subject, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter an email address, like name@example.com.'
  if (subject.trim().length < 3) errors.subject = 'Enter a subject of at least 3 characters.'
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

function Field({ id, label, error, multiline, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <Control
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field"
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.9375rem] font-medium text-cherry">{error}</p>}
    </div>
  )
}

/** The form checks its fields but has no backend yet, and says so. */
function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [checked, setChecked] = useState(false)
  const formRef = useRef(null)

  const field = (id) => ({
    id,
    value: values[id],
    error: errors[id],
    onChange: (event) => {
      setValues((previous) => ({ ...previous, [id]: event.target.value }))
      setErrors((previous) => ({ ...previous, [id]: undefined }))
      setChecked(false)
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const [first] = Object.keys(found)
    if (first) formRef.current.elements[first].focus()
    setChecked(!first)
  }

  return (
    <>
      <PageHero
        title="Contact"
        description="Ask about a place, correct something we got wrong, or offer a photograph."
        breadcrumbs={[{ label: 'Contact' }]}
      />
      <section className="wrap section-tight grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Name" type="text" autoComplete="name" {...field('name')} />
            <Field label="Email" type="email" autoComplete="email" {...field('email')} />
          </div>
          <Field label="Subject" type="text" {...field('subject')} />
          <Field label="Message" multiline rows={7} {...field('message')} />
          <Button type="submit">Send message</Button>
          <div role="status">
            {checked && (
              <p className="bg-mist p-5 leading-relaxed">
                <strong>Your message was not sent.</strong> This form is not
                connected to an inbox yet. Your text is still here, so you can copy it.
              </p>
            )}
          </div>
        </form>
        <div className="space-y-8 lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="t-item">Email</h2>
            <p className="mt-2 leading-relaxed text-muted">Our address will be listed here once it is set up.</p>
          </div>
          <div>
            <h2 className="t-item">Tourism offices</h2>
            <p className="mt-2 leading-relaxed text-muted">
              We leave out phone numbers for city and woreda offices until we have confirmed them.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
