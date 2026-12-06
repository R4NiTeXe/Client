import { useEffect, useRef, useState } from 'react'
import { Menu, X, Quote } from 'lucide-react'
import Container from './Container.jsx'
import ButtonLink from './ButtonLink.jsx'
import Logo from './Logo.jsx'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our Work' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

const SECTION_IDS = ['home', 'about', 'services', 'work', 'faq', 'contact']

function Wordmark() {
  return (
    <a
      href="#home"
      className="inline-flex max-w-[46vw] items-center sm:max-w-none"
      aria-label="AtoZ Engraving — home"
    >
      {/* Full lockup (transparent field) — no separate text beside it */}
      <Logo className="h-9 w-auto sm:h-10 md:h-11" decorative={false} />
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const toggleRef = useRef(null)
  const headerRef = useRef(null)
  const panelRef = useRef(null)

  // Depth appears once the page moves — keeps the first paint clean.
  // Direct DOM write (not state): avoids a header re-render on scroll.
  useEffect(() => {
    const header = headerRef.current
    if (!header) return undefined
    const onScroll = () => {
      header.classList.toggle('header-scrolled', window.scrollY > 10)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: mark the section currently in view with aria-current.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Mobile menu: Escape closes, outside click closes, focus is trapped
  // inside the panel while open, body scroll is locked, focus returns
  // to the toggle on close.
  useEffect(() => {
    if (!open) return undefined
    const previouslyFocused = document.activeElement

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = panel.querySelectorAll(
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

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    // Move focus into the panel so the trap starts somewhere sensible.
    panelRef.current?.querySelector('a[href], button')?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        // Focus was moved to the toggle by Escape handler; otherwise restore.
        if (document.activeElement === document.body) previouslyFocused.focus()
      }
    }
  }, [open])

  const close = () => setOpen(false)

  const linkClass = (isActive) =>
    `inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors ${
      isActive
        ? 'text-gold after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-gold after:content-[""]'
        : 'text-white/80 hover:bg-white/10 hover:text-white'
    }`

  // <header> is fixed (not sticky) — required alongside GSAP ScrollSmoother.
  // Shadow class is toggled by the scroll listener above (no re-render).
  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 bg-navy text-white transition-shadow duration-300"
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Wordmark />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative ${linkClass(isActive)}`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="#contact" size="sm" icon={Quote}>
            Get a Quote
          </ButtonLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`border-t border-white/10 md:hidden ${open ? '' : 'hidden'}`}
      >
        <Container className="flex flex-col py-3">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {LINKS.map((link) => {
                const isActive = activeId === link.href.slice(1)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={close}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative flex min-h-11 items-center rounded-md px-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'text-gold'
                          : 'text-white/85 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="mt-3 border-t border-white/10 pt-3">
            <ButtonLink href="#contact" onClick={close} className="w-full" icon={Quote}>
              Get a Quote
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  )
}
