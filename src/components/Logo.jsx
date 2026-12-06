import { company } from '../data/company.js'

/**
 * Brand lockup image (full AtoZ ENGRAVING artwork).
 * Aspect comes from company.logo (width/height) — never force square.
 * Renders nothing until the logo is confirmed in company.js —
 * pending fields are treated as "no data" per TRD §11.
 *
 * Pass decorative={false} when the image is the only label (alt applies).
 * Default decorative=true sits beside a visible text wordmark.
 */
export default function Logo({ className = 'h-10 w-auto', decorative = true }) {
  if (company.logo.status !== 'confirmed' || !company.logo.src) return null
  const { src, alt, width, height } = company.logo
  return (
    <img
      src={src}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? 'true' : undefined}
      width={width ?? 1607}
      height={height ?? 962}
      decoding="async"
      className={`inline-block max-w-full shrink-0 ${className}`}
    />
  )
}
