import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WordReveal from './WordReveal.jsx'
import { prefersReducedMotion, EASE_SETTLE } from '../lib/motion.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Shared section header: eyebrow label + split-word title + optional lead.
 * `tone` switches colour for dark sections; alignment is opt-in.
 *
 * Motion (GSAP only — one animation stack site-wide): eyebrow and lead
 * rise/fade in on first view; the title reveals word-by-word from a mask.
 * All triggers fire once; reduced motion shows everything immediately.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  as: Tag = 'h2',
  className = '',
}) {
  const isDark = tone === 'dark'
  const rootRef = useRef(null)
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const targets = rootRef.current.querySelectorAll('[data-heading-fade]')
      if (!targets.length) return
      gsap.from(targets, {
        autoAlpha: 0,
        y: 14,
        duration: 0.65,
        ease: EASE_SETTLE,
        stagger: 0.18,
        clearProps: 'all',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [eyebrow, description])

  const reduce = prefersReducedMotion()

  return (
    <div ref={rootRef} className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? (
        <span
          data-heading-fade={reduce ? undefined : ''}
          className={`eyebrow ${isDark ? 'text-gold' : ''}`}
        >
          {eyebrow}
        </span>
      ) : null}

      <WordReveal
        as={Tag}
        text={title}
        className={isDark ? 'heading-section text-white' : 'heading-section'}
      />

      {description ? (
        <p
          data-heading-fade={reduce ? undefined : ''}
          className={`max-w-2xl text-lead ${isDark ? 'text-white/75' : ''}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
