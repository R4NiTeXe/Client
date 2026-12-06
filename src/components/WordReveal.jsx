import { Fragment, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion, EASE_SETTLE } from '../lib/motion.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Word-by-word masked text reveal, driven by GSAP (site's single
 * animation stack — no motion/react).
 *
 * The ScrollTrigger watches the OUTER mask element — never the
 * translated inner span (it sits fully outside the clip box, so it
 * would never cross the start line). Inner spans then rise from the
 * mask once the heading scrolls into view, and hold (clearProps).
 *
 * Accessibility: aria-label carries the full string; split fragments
 * are aria-hidden. Reduced motion renders plain text.
 */
export default function WordReveal({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.045,
  amount = 0.35,
}) {
  const rootRef = useRef(null)
  const words = String(text).split(/\s+/).filter(Boolean)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const inners = rootRef.current.querySelectorAll('[data-word-inner]')
      if (!inners.length) return
      gsap.from(inners, {
        yPercent: 115,
        duration: 0.7,
        ease: EASE_SETTLE,
        stagger,
        delay,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: rootRef.current,
          start: `top ${Math.round((1 - amount) * 100)}%`,
          once: true,
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [text, delay, stagger, amount])

  if (prefersReducedMotion()) return <Tag className={className}>{text}</Tag>

  return (
    <Tag ref={rootRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
          >
            <span data-word-inner className="inline-block">
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
