import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Info, Mail, MapPin, Send } from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import Button from '../components/Button'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function ContactMap() {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined

    const map = L.map(el, {
      center: [7.6756, 36.8479],
      zoom: 12,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    const pin = L.divIcon({
      className: 'vj-custom-pin',
      html: '<span style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:#173D2B;border:2.5px solid #FFFFFF;box-shadow:0 4px 12px rgba(23,61,43,0.35);"><span style="width:8px;height:8px;border-radius:9999px;background:#C5A46D;"></span></span>',
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    })

    L.marker([7.6756, 36.8479], { icon: pin })
      .addTo(map)
      .bindPopup('<strong>Jimma City</strong><br/>Oromia Region, Southwestern Ethiopia')
      .openPopup()

    return () => {
      map.remove()
    }
  }, [])

  return (
    <div className="h-72 w-full rounded-md overflow-hidden border border-border bg-surface relative z-0">
      <div
        ref={containerRef}
        aria-label="Map centered on Jimma, Ethiopia"
        className="w-full h-full"
      />
    </div>
  )
}

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  const validate = (values) => {
    const nextErrors = {}
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a short subject.'
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.'
    }
    return nextErrors
  }

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmittedData(null)
      return
    }

    setErrors({})
    setSubmittedData({ ...formData })
    setFormData(INITIAL_FORM)
  }

  return (
    <MainLayout>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Visit Jimma"
        description="Have a question about destinations, woreda updates, photo attributions, or travel planning across Jimma Zone? Send us a message below."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section-space-sm bg-cream">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-border rounded-md p-6 sm:p-8 shadow-xs">
            <h2 className="heading-sub mb-2">Send a Message</h2>
            <p className="text-sm text-muted mb-6">
              All fields are validated before submission. This frontend phase
              validates and previews your inquiry locally prior to future
              backend API integration.
            </p>

            {submittedData && (
              <div
                role="status"
                className="mb-6 p-4 rounded-md bg-forest/8 border border-forest/30 text-forest flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold">
                    Thank you, {submittedData.name}! Your inquiry is ready.
                  </p>
                  <p className="text-muted mt-1">
                    Subject: <strong>{submittedData.subject}</strong> · Reply
                    email recorded: {submittedData.email}. (Frontend demo mode —
                    no external email server connected yet.)
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-sm border bg-cream/50 focus:bg-white ${
                      errors.name ? 'border-red-600' : 'border-border'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-sm border bg-cream/50 focus:bg-white ${
                      errors.email ? 'border-red-600' : 'border-border'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange('subject')}
                  placeholder="Destination inquiry, woreda update, or photo credit"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-sm border bg-cream/50 focus:bg-white ${
                    errors.subject ? 'border-red-600' : 'border-border'
                  }`}
                />
                {errors.subject && (
                  <p className="text-xs text-red-700 mt-1">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange('message')}
                  placeholder="Share your questions or local tourism updates..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-sm border bg-cream/50 focus:bg-white resize-y ${
                    errors.message ? 'border-red-600' : 'border-border'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg">
                <Send className="w-4 h-4" />
                <span>Send Inquiry</span>
              </Button>
            </form>
          </div>

          {/* Placeholder Contact Info & Location Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-border rounded-md p-6 space-y-4">
              <h2 className="heading-sub">Contact Information (Placeholders)</h2>
              <div className="space-y-3 text-sm text-muted">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-coffee shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    <strong className="text-ink block">Region</strong>
                    Jimma City &amp; Jimma Zone, Oromia Region, Ethiopia
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-coffee shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    <strong className="text-ink block">Platform Email (Placeholder)</strong>
                    contact@visitjimma.example
                  </span>
                </p>
              </div>

              <div className="p-3.5 rounded-sm bg-cream border border-border text-xs text-muted flex items-start gap-2">
                <Info className="w-4 h-4 text-coffee shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Official municipal or woreda tourism telephone numbers and
                  office emails are intentionally omitted until verified.
                </span>
              </div>
            </div>

            <div className="bg-white border border-border rounded-md p-6 space-y-3">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Jimma Location Map
              </h2>
              <ContactMap />
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Contact
