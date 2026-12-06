import { useState } from 'react'
import { ImageOff, Maximize2 } from 'lucide-react'
import { imageUrl, imageSrcSet } from '../lib/cloudinary.js'

/**
 * Studio gallery card. Displays the 4:3 studio photograph with restrained
 * lift/zoom hover affordance, category eyebrow, clean title, and opens the
 * lightbox preview on click.
 */
export default function ProjectCard({ project, onOpen, featured = false }) {
  const [failed, setFailed] = useState(false)
  const src = imageUrl(project, 1200)
  const srcSet = imageSrcSet(project)
  const alt = project.alt ?? ''
  const showImage = src && !failed

  return (
    <article className="card-surface card-lift group flex h-full flex-col overflow-hidden">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Inspect ${project.title}${project.subtitle ? ` — ${project.subtitle}` : ''}`}
        className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-offset-[-3px]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#d4d6d9]">
          {showImage ? (
            <img
              src={src}
              srcSet={srcSet ?? undefined}
              sizes={
                featured
                  ? '(min-width: 768px) 33vw, 100vw'
                  : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'
              }
              alt={alt}
              width={project.width ?? 1440}
              height={project.height ?? 1080}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
              <ImageOff aria-hidden="true" size={26} />
              <span className="text-xs">Image unavailable</span>
            </div>
          )}

          {featured ? (
            <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded bg-navy/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold shadow-sm">
              Featured
            </span>
          ) : null}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-md bg-navy/80 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Maximize2 size={15} />
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-1 p-4 sm:p-5">
          {project.category ? (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-ink">
              {project.category}
            </span>
          ) : null}
          <h3 className="font-display text-base font-bold leading-snug text-navy">
            {project.title}
          </h3>
          {project.subtitle ? (
            <p className="text-xs font-medium text-muted">{project.subtitle}</p>
          ) : null}
          {featured && project.description ? (
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
          ) : null}
        </div>
      </button>
    </article>
  )
}
