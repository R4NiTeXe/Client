import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { company } from '../data/company.js'

/**
 * Company lockup plate — real brand artwork (images/Logo.jpeg →
 * public/logo.png, transparent field) framed like a mounted brass plate.
 * Decorative presentation only; alt text carries the accessible name.
 */
function LogoPlate() {
  const { src, alt, width, height } = company.logo
  if (company.logo.status !== 'confirmed' || !src) return null

  return (
    <figure className="card-surface card-static relative overflow-hidden p-6 sm:p-8" data-speed="1.05">
      {/* Corner screws */}
      <span aria-hidden="true" className="absolute left-3 top-3 size-1.5 rounded-full bg-line" />
      <span aria-hidden="true" className="absolute right-3 top-3 size-1.5 rounded-full bg-line" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 size-1.5 rounded-full bg-line" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 size-1.5 rounded-full bg-line" />

      <div className="relative mx-auto flex w-full max-w-sm items-center justify-center rounded-md border border-gold-deep/60 bg-gradient-to-b from-navy-soft to-navy px-5 py-6 shadow-[inset_0_1px_0_rgba(244,179,35,0.25)] sm:px-7 sm:py-8">
        <img
          src={src}
          alt={alt}
          width={width ?? 1607}
          height={height ?? 962}
          decoding="async"
          className="h-auto w-full max-w-[18rem] sm:max-w-[20rem]"
        />
      </div>

      <figcaption className="mt-5 text-center text-xs text-muted">
        AtoZ Engraving company lockup — workshop photography will sit alongside this once
        approved images are available.
      </figcaption>
    </figure>
  )
}

export default function About() {
  const about = company.about

  // overflow-hidden clips the pre-reveal x-offset so it never widens the page
  return (
    <section
      id="about"
      className="scroll-mt-16 overflow-hidden bg-surface py-16 sm:scroll-mt-[4.5rem] sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About us" title={about.heading} />
            <Reveal delay={0.15} className="mt-6 max-w-2xl">
              <p className="text-lead">{about.body}</p>
            </Reveal>
          </div>

          <Reveal variant="right" className="lg:col-span-5">
            <LogoPlate />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
