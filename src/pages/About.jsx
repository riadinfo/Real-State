import { Container, Reveal, SectionLabel } from '../components/Reveal.jsx'

const values = [
  ['Discretion', 'Off-market introductions and quiet representation for families who prefer not to be seen shopping across Gulshan.'],
  ['Taste', 'We decline more homes than we list. Light, street, and livability come before a brochure square-footage.'],
  ['Pace', 'A search should feel considered, not urgent. We work on your calendar, not the city’s noise.'],
]

export default function About() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy pt-32 pb-24">
        <img
          src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-navy/50" />
        <Container className="relative">
          <SectionLabel light>Our studio</SectionLabel>
          <h1 className="font-display max-w-3xl text-5xl text-white sm:text-7xl">
            A smaller brokerage, for Dhaka.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
            Aurelia opened in Gulshan in 2014 to represent homes — and people — with the
            patience of a private studio, not a listing mill.
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80"
              alt="Studio interior"
              className="h-[480px] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <SectionLabel>The idea</SectionLabel>
            <h2 className="font-display text-4xl text-navy">Not more inventory. Better floors.</h2>
            <p className="mt-5 leading-8 text-mute">
              Dhaka’s public market is loud. Our work is to edit it. We keep a short book of
              residences across Gulshan, Banani, Baridhara, Dhanmondi, Uttara, Bashundhara, and
              Purbachal — and we match them to clients who already know how they want to live.
            </p>
            <p className="mt-4 leading-8 text-mute">
              Buying or selling with Aurelia means a named advisor, private visits, and a process
              that never treats a home like a commodity. Papers, parking, generator, and the
              street you will actually walk — we care about all of it.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container>
          <Reveal>
            <SectionLabel>Principles</SectionLabel>
            <h2 className="font-display text-4xl text-navy">How we choose to work</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 80} className="border-t border-sand pt-6">
                <h3 className="font-display text-2xl text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-mute">{copy}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}
