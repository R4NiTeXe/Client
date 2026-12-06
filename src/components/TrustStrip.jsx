import { Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import Container from './Container.jsx'
import Reveal from './Reveal.jsx'
import { contact } from '../data/company.js'
import { formatAddress, formatHours } from '../lib/contact.js'

/**
 * Trust strip — only client-confirmed signals (address, hours,
 * direct-contact model, no-data-storage promise). No fake
 * testimonials, stats, or logos. Sits between the process section
 * and FAQ/contact as a calm NAP anchor for local SEO.
 */
const SIGNALS = [
  {
    id: 'location',
    icon: MapPin,
    label: 'Workshop',
    value: formatAddress(),
    accent: 'gold',
  },
  {
    id: 'hours',
    icon: Clock,
    label: 'Open',
    value: formatHours(),
    accent: 'gold',
  },
  {
    id: 'direct',
    icon: MessageCircle,
    label: 'Talk to us',
    value: 'Phone, WhatsApp, or email — always a person, never a bot',
    accent: 'emerald',
  },
  {
    id: 'privacy',
    icon: ShieldCheck,
    label: 'Nothing stored',
    value: 'No online forms — nothing you send through this site is kept by this site',
    accent: 'emerald',
  },
]

export default function TrustStrip() {
  if (contact.address.status !== 'confirmed' && contact.hours.status !== 'confirmed') {
    return null
  }

  return (
    <section
      aria-label="Why customers can trust this page"
      className="relative bg-deep py-10 text-white sm:py-12"
    >
      <div aria-hidden="true" className="hairline-engraved absolute inset-x-0 top-0 h-px" />
      <Container>
        <Reveal as="ul" stagger={0.08} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNALS.map((signal) => {
            const Icon = signal.icon
            const emerald = signal.accent === 'emerald'
            return (
              <li key={signal.id} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md border ${
                    emerald
                      ? 'border-emerald-bright/30 bg-emerald-bright/10 text-emerald-bright'
                      : 'border-gold/30 bg-gold/10 text-gold'
                  }`}
                >
                  <Icon aria-hidden="true" size={17} strokeWidth={2} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      emerald ? 'text-emerald-bright' : 'text-gold'
                    }`}
                  >
                    {signal.label}
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-white/75">
                    {signal.value}
                  </span>
                </span>
              </li>
            )
          })}
        </Reveal>
      </Container>
    </section>
  )
}
