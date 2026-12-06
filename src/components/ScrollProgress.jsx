import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion.js'

/**
 * Thin gold reading-progress hairline pinned to the top of the viewport.
 * Writes transform directly to the DOM (no React state per frame) so
 * scrolling never triggers a component re-render — keeps 60fps on phones.
 * Hidden for reduced motion.
 */
export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  if (prefersReducedMotion()) return null

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-gold to-bronze"
      style={{ transform: 'scaleX(0)' }}
    />
  )
}
