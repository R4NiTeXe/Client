import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { imageUrl } from '../lib/cloudinary.js'

/**
 * Accessible full-view lightbox for gallery items.
 * Rendered via portal into document.body so fixed positioning stays outside
 * GSAP ScrollSmoother's transformed wrapper. Supports Escape, Left/Right arrows,
 * backdrop click, focus trapping, and focus restoration.
 */
export default function GalleryLightbox({ items, activeIndex, onClose, onSelectIndex }) {
  const closeBtnRef = useRef(null)
  const dialogRef = useRef(null)
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const item = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return undefined
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const smoother = ScrollSmoother.get()
    smoother?.paused(true)

    // Focus close button on open
    closeBtnRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key === 'ArrowRight' && items.length > 1) {
        event.preventDefault()
        onSelectIndex((activeIndex + 1) % items.length)
        return
      }
      if (event.key === 'ArrowLeft' && items.length > 1) {
        event.preventDefault()
        onSelectIndex((activeIndex - 1 + items.length) % items.length)
        return
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      smoother?.paused(false)
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex])

  if (!isOpen || !item) return null

  const src = imageUrl(item)
  const hasPrevNext = items.length > 1

  const handleEnquireClick = () => {
    onClose()
  }

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-deep/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-white/15 bg-navy shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {item.featured ? (
              <span className="shrink-0 rounded bg-gold/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                Featured
              </span>
            ) : null}
            <span className="truncate text-xs font-semibold uppercase tracking-wider text-white/65">
              {item.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium tabular-nums text-white/60">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="inline-flex size-10 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
        </div>

        {/* Main stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#d4d6d9]">
          <img
            src={src}
            alt={item.alt || item.title}
            className="max-h-[60vh] w-full object-contain sm:max-h-[66vh]"
          />

          {hasPrevNext ? (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous project image"
                className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/80 text-white shadow-lg transition-colors hover:bg-navy hover:text-gold"
              >
                <ChevronLeft aria-hidden="true" size={22} />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next project image"
                className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy/80 text-white shadow-lg transition-colors hover:bg-navy hover:text-gold"
              >
                <ChevronRight aria-hidden="true" size={22} />
              </button>
            </>
          ) : null}
        </div>

        {/* Caption & direct action */}
        <div className="flex flex-col gap-4 border-t border-white/10 bg-navy px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            <h3 id="lightbox-title" className="font-display text-lg font-bold text-white">
              {item.title}
              {item.subtitle ? (
                <span className="font-normal text-white/70"> — {item.subtitle}</span>
              ) : null}
            </h3>
            {item.description ? (
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/70">
                {item.description}
              </p>
            ) : null}
          </div>

          <a
            href="#contact"
            onClick={handleEnquireClick}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-gold-deep"
          >
            Enquire about similar work
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}
