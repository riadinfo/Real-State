import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Container, Reveal, SectionLabel } from '../components/Reveal.jsx'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-28 pb-24">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
          <h1 className="font-display text-4xl text-navy sm:text-6xl">Start a private conversation.</h1>
          <p className="mt-5 max-w-md leading-7 text-mute">
            Buying, selling, or simply curious about a road in Gulshan or a floor in Dhanmondi.
            Tell us a little — we will reply with a named advisor, not a generic inbox.
          </p>
          <div className="mt-10 space-y-5 text-sm">
            <p className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-gold" />
              Plot 12, Road 53, Gulshan 2, Dhaka 1212
            </p>
            <p className="flex items-center gap-3">
              <Phone size={16} className="text-gold" /> +880 1711-220100
            </p>
            <p className="flex items-center gap-3">
              <Mail size={16} className="text-gold" /> hello@aurelia.com.bd
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="bg-white p-6 sm:p-10">
          {sent ? (
            <div className="flex min-h-[360px] flex-col justify-center">
              <p className="font-display text-4xl text-navy">Thank you.</p>
              <p className="mt-4 max-w-sm text-mute">
                We have your note. An advisor will reach out within one business day to arrange
                a viewing or a first conversation.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs tracking-wide text-mute uppercase">
                First name
                <input required className="mt-2 w-full border border-sand px-3 py-3 text-sm text-ink outline-none" />
              </label>
              <label className="text-xs tracking-wide text-mute uppercase">
                Last name
                <input required className="mt-2 w-full border border-sand px-3 py-3 text-sm text-ink outline-none" />
              </label>
              <label className="text-xs tracking-wide text-mute uppercase sm:col-span-2">
                Email
                <input required type="email" className="mt-2 w-full border border-sand px-3 py-3 text-sm text-ink outline-none" />
              </label>
              <label className="text-xs tracking-wide text-mute uppercase">
                Phone
                <input className="mt-2 w-full border border-sand px-3 py-3 text-sm text-ink outline-none" />
              </label>
              <label className="text-xs tracking-wide text-mute uppercase">
                Interest
                <select className="mt-2 w-full border border-sand px-3 py-3 text-sm text-ink outline-none">
                  <option>Buying</option>
                  <option>Selling</option>
                  <option>Renting</option>
                  <option>Private valuation</option>
                </select>
              </label>
              <label className="text-xs tracking-wide text-mute uppercase sm:col-span-2">
                Message
                <textarea rows={5} required className="mt-2 w-full border border-sand px-3 py-3 text-sm text-ink outline-none" />
              </label>
              <button
                type="submit"
                className="bg-navy py-4 text-[11px] tracking-[0.22em] text-cream uppercase sm:col-span-2"
              >
                Send message
              </button>
            </form>
          )}
        </Reveal>
      </Container>
    </div>
  )
}
