import { HelpCircle } from 'lucide-react'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { faqs } from '../data/faq.js'

/**
 * FAQ — honest answers built only from confirmed facts.
 * Doubles as the visible source for FAQPage structured data
 * (Seo.jsx). Native <details>/<summary>: keyboard-accessible,
 * no JS, no animation library needed.
 */
export default function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-16 bg-surface py-16 sm:scroll-mt-[4.5rem] sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Common questions"
          title="Before you get in touch"
          description="Straight answers to the things people ask us most. If your question is not here, call or WhatsApp — we will answer it directly."
        />

        <Reveal className="mt-10 grid gap-4 lg:grid-cols-2">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="group card-surface open:border-bronze/40 h-fit"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <HelpCircle
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-gold-ink"
                />
                <span className="flex-1 font-display text-base font-bold text-navy">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="relative size-4 shrink-0 text-navy/50 transition-transform duration-200 group-open:rotate-45 before:absolute before:left-1/2 before:top-1/2 before:h-3.5 before:w-0.5 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-1/2 after:h-0.5 after:w-3.5 after:-translate-x-1/2 after:-translate-y-1/2 after:bg-current"
                />
              </summary>
              <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
