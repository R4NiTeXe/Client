import { useMemo, useState } from 'react'
import { ArrowRight, Images } from 'lucide-react'
import Container from '../components/Container.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import GalleryLightbox from '../components/GalleryLightbox.jsx'
import Reveal from '../components/Reveal.jsx'
import { galleryCategories, projects } from '../data/projects.js'

/**
 * Our Work / gallery.
 * - Keeps the 3 `(.)`-marked featured pieces strictly at the top in a
 *   balanced 3-column showcase row.
 * - Organizes the remaining workshop photographs by craft category with
 *   accessible category filtering and a full-view lightbox.
 */
export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const hasProjects = projects.length > 0

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length }
    for (const item of projects) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return projects
    return projects.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  const featuredItems = useMemo(
    () => (selectedCategory === 'All' ? visibleItems.filter((item) => item.featured) : []),
    [selectedCategory, visibleItems],
  )

  const collectionItems = useMemo(
    () => (selectedCategory === 'All' ? visibleItems.filter((item) => !item.featured) : visibleItems),
    [selectedCategory, visibleItems],
  )

  const openLightbox = (projectId) => {
    const index = visibleItems.findIndex((item) => item.id === projectId)
    if (index >= 0) setLightboxIndex(index)
  }

  return (
    <section
      id="work"
      className="scroll-mt-16 bg-white py-16 sm:scroll-mt-[4.5rem] sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our work"
            title="Selected projects"
            description="Genuine photographs of copper masters, thappa dies, steel punches, and laser-marked plates crafted at our Kolkata workshop."
          />

          {hasProjects ? (
            <div
              role="tablist"
              aria-label="Filter gallery by work category"
              className="flex flex-wrap gap-2"
            >
              {galleryCategories.map((category) => {
                const count = categoryCounts[category] ?? 0
                if (category !== 'All' && count === 0) return null
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(category)
                      setLightboxIndex(null)
                    }}
                    className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md border px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'border-navy bg-navy text-white'
                        : 'border-line bg-surface text-navy hover:border-navy/35'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        isActive ? 'text-gold' : 'text-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>

        {hasProjects ? (
          <Reveal className="mt-10 space-y-10">
            {/* Top 3 Featured Showcase — strictly ordered first */}
            {featuredItems.length > 0 ? (
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink">
                    Featured highlights
                  </h3>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>

                <ul className="grid gap-6 md:grid-cols-3">
                  {featuredItems.map((project) => (
                    <li key={project.id}>
                      <ProjectCard
                        project={project}
                        featured
                        onOpen={() => openLightbox(project.id)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Organized Workshop Collection */}
            {collectionItems.length > 0 ? (
              <div>
                {selectedCategory === 'All' ? (
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-6 bg-navy/30" aria-hidden="true" />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Workshop catalogue
                    </h3>
                    <span className="h-px flex-1 bg-line" aria-hidden="true" />
                  </div>
                ) : null}

                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {collectionItems.map((project) => (
                    <li key={project.id}>
                      <ProjectCard
                        project={project}
                        featured={project.featured}
                        onOpen={() => openLightbox(project.id)}
                      />
                    </li>
                  ))}

                  {/* Balances the 11-item All grid into 3 complete 4-column rows */}
                  {selectedCategory === 'All' ? (
                    <li>
                      <div className="flex h-full flex-col justify-between rounded-lg border border-navy/15 bg-gradient-to-b from-navy-soft to-navy p-6 text-white">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                            Custom jobs
                          </span>
                          <h3 className="mt-2 font-display text-lg font-bold text-white">
                            Need a custom die or plate?
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-white/75">
                            Share a sketch, sample, or dimensions with us — we confirm every detail
                            before work begins.
                          </p>
                        </div>
                        <a
                          href="#contact"
                          className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-white"
                        >
                          Discuss your requirement
                          <ArrowRight aria-hidden="true" size={16} />
                        </a>
                      </div>
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </Reveal>
        ) : (
          <Reveal className="mt-10">
            <div className="blueprint-panel relative overflow-hidden rounded-lg border border-navy/15 px-6 py-14 text-center">
              <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
              <div className="relative flex flex-col items-center gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-md border border-gold/40 bg-navy text-gold">
                  <Images aria-hidden="true" size={24} />
                </span>
                <p className="font-display text-lg font-bold text-navy">
                  Project gallery is being prepared
                </p>
                <p className="max-w-md text-sm text-muted">
                  Approved photographs of completed work will be published here. Until then, ask us
                  directly — we will share examples with you over phone or WhatsApp.
                </p>
                <a
                  href="#contact"
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold-ink"
                >
                  Ask for examples
                  <ArrowRight aria-hidden="true" size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </Container>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </section>
  )
}
