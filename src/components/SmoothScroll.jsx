import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { prefersReducedMotion, hasFinePointer } from '../lib/motion.js'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

/**
 * Scroll layer, chosen by input type:
 *
 * - Fine pointer (desktop/mouse): GSAP ScrollSmoother — momentum easing
 *   plus data-speed parallax. Fixed UI stays outside the wrapper.
 * - Coarse pointer (phone/tablet touch): NO smoother (zero input lag).
 *   Native OS momentum scrolling instead, with `scroll-behavior: smooth`
 *   so nav/anchor jumps ease the same way desktop does — the "PC feel"
 *   without fighting the finger.
 * - prefers-reduced-motion: plain document flow, instant jumps.
 */
export default function SmoothScroll({ children }) {
  useLayoutEffect(() => {
    const root = document.documentElement

    if (prefersReducedMotion()) return undefined

    if (!hasFinePointer()) {
      // Touch path: skip ScrollSmoother entirely; ease anchor jumps only.
      root.classList.add('native-smooth-scroll')
      return () => root.classList.remove('native-smooth-scroll')
    }

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.15,
      effects: true,
      smoothTouch: 0,
    })
    return () => smoother.kill(true)
  }, [])

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  )
}
