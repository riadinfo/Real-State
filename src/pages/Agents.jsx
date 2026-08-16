import { Mail, Phone } from 'lucide-react'
import { agents } from '../data/agents.js'
import { Container, Reveal, SectionLabel } from '../components/Reveal.jsx'

export default function Agents() {
  return (
    <div className="pt-28 pb-24">
      <Container>
        <Reveal>
          <SectionLabel>Advisors</SectionLabel>
          <h1 className="font-display max-w-3xl text-4xl text-navy sm:text-6xl">
            Specialists, not a call center.
          </h1>
          <p className="mt-5 max-w-xl text-mute leading-7">
            Each advisor covers the Dhaka they actually live in. You will speak to the same
            person from first conversation to closing.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {agents.map((agent, index) => (
            <Reveal key={agent.id} delay={index * 70} className="grid gap-6 bg-white p-4 sm:grid-cols-[220px_1fr] sm:p-6">
              <img src={agent.image} alt={agent.name} className="h-72 w-full object-cover sm:h-full" />
              <div className="flex flex-col justify-center py-2">
                <p className="text-xs tracking-[0.2em] text-gold uppercase">{agent.role}</p>
                <h2 className="font-display mt-2 text-3xl text-navy">{agent.name}</h2>
                <p className="mt-1 text-sm text-mute">{agent.focus}</p>
                <p className="mt-4 text-sm leading-7 text-mute">{agent.bio}</p>
                <div className="mt-5 flex gap-8 text-sm">
                  <span>
                    <strong className="block font-display text-xl text-navy">{agent.sales}</strong>
                    Career volume
                  </span>
                  <span>
                    <strong className="block font-display text-xl text-navy">{agent.deals}</strong>
                    Homes placed
                  </span>
                </div>
                <div className="mt-5 flex flex-col gap-2 text-sm">
                  <a href={`tel:${agent.phone}`} className="inline-flex items-center gap-2">
                    <Phone size={14} className="text-gold" /> {agent.phone}
                  </a>
                  <a href={`mailto:${agent.email}`} className="inline-flex items-center gap-2">
                    <Mail size={14} className="text-gold" /> {agent.email}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  )
}
