/**
 * Service list.
 *
 * STATUS: CONFIRMED — the client approved these four services in the
 * Phase 7 content sign-off (12 Oct 2026). Descriptions were expanded
 * 6 Dec 2026 (same approved scope, plain language — no new claims).
 * Still do not add machine types, tolerances, turnaround times, or
 * industries served without further client confirmation.
 *
 * `icon` maps to a Lucide icon name rendered by ServiceCard.
 */

export const servicesConfirmed = true

export const services = [
  {
    id: 'custom-engraving',
    status: 'confirmed',
    icon: 'PenTool',
    title: 'Custom Engraving',
    description:
      'Engraving shaped around your item and requirement — one piece or many. Tell us what needs engraving and the text or design you have in mind; we confirm every detail with you before any work starts, so nothing is cut until you are happy with it.',
    cta: '#contact',
    ctaLabel: 'Ask about engraving',
  },
  {
    id: 'personalised-gifts',
    status: 'confirmed',
    icon: 'Gift',
    title: 'Personalised Gifts & Items',
    description:
      'Names, messages, and designs engraved on gifts and personal items — the kind of detail that turns a plain present into something someone keeps. Share the item and the wording; we confirm the layout with you before engraving.',
    cta: '#contact',
    ctaLabel: 'Personalise a gift',
  },
  {
    id: 'nameplates-signage',
    status: 'confirmed',
    icon: 'PanelTop',
    title: 'Nameplates & Signage',
    description:
      'Engraved nameplates and signs for homes, offices, and businesses — clear lettering that lasts. Tell us the size, the text, and where it will be mounted; we confirm the details with you before the work begins.',
    cta: '#contact',
    ctaLabel: 'Request a nameplate',
  },
  {
    id: 'business-orders',
    status: 'confirmed',
    icon: 'Building2',
    title: 'Business & Bulk Orders',
    description:
      'Engraving for business requirements, discussed and quoted directly with us — no middle layers. Tell us the item, the quantity, and what needs engraving on each; we confirm the work and the quote with you before it starts.',
    cta: '#contact',
    ctaLabel: 'Discuss bulk orders',
  },
]
