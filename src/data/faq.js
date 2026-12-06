/**
 * FAQ content.
 *
 * STATUS: answers contain ONLY client-confirmed facts (address, hours,
 * contact method, process described in company.js). Do not add claims
 * about turnaround times, machine types, pricing, or delivery — those
 * need explicit client confirmation (see CONTENT-SIGNOFF.md).
 *
 * Used by src/sections/Faq.jsx and the FAQPage structured data in
 * src/components/Seo.jsx — keep both in sync when editing.
 */

export const faqs = [
  {
    id: 'how-to-order',
    question: 'How do I place an order?',
    answer:
      'Call, send a WhatsApp message, or email us — there is no online form. Tell us the item and the text or design you want engraved; we confirm every detail with you directly before any work starts.',
  },
  {
    id: 'what-items',
    question: 'What can you engrave?',
    answer:
      'We handle custom engraving, personalised gifts and items, nameplates and signage, and business or bulk orders. The exact list can vary — confirm the current service list with us before ordering so we can be straight with you about what we can take on.',
  },
  {
    id: 'bulk-orders',
    question: 'Do you take business and bulk orders?',
    answer:
      'Yes. Bulk and business requirements are discussed and quoted directly with us — call or WhatsApp and tell us the item, the quantity, and what needs engraving.',
  },
  {
    id: 'where-located',
    question: 'Where are you located?',
    answer:
      'Muchi Bazar Clock Tower, 19H/H2 Harish Neogi Road, Ultodanga, Kolkata 700067. The map in the contact section opens the exact location in Google Maps.',
  },
  {
    id: 'opening-hours',
    question: 'What are your opening hours?',
    answer:
      'Monday to Saturday, 10:00 AM to 08:00 PM. We are closed on Sunday.',
  },
  {
    id: 'data-storage',
    question: 'Does this website store my details?',
    answer:
      'No. There are no online forms and no accounts — your message goes straight to us through your own phone or email app, and nothing is stored by this website.',
  },
]
