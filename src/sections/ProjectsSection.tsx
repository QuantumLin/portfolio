import { useCallback, useState, type KeyboardEvent } from 'react'
import SectionDivider from '../components/decor/SectionDivider.tsx'
import Container from '../components/layout/Container.tsx'
import Section from '../components/layout/Section.tsx'
import ProjectCard from '../components/ui/ProjectCard.tsx'
import ProjectModal from '../components/ui/ProjectModal.tsx'
import Reveal from '../components/ui/Reveal.tsx'
import SectionHeading from '../components/ui/SectionHeading.tsx'
import { projects, type Project } from '../data/projects.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { localized } from '../i18n/translations.ts'

/** Generic title for placeholder cards that have no content yet. */
const placeholderTitle = localized((t) => t.projects.placeholderTitle)

/**
 * Shortest cyclic offset from `activeIndex` to `index` in a list of length `total`.
 * Returns 0 for the centered card, -1 for left adjacent, +1 for right adjacent.
 */
function getCyclicOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex
  const half = total / 2
  if (diff > half) diff -= total
  if (diff < -half) diff += total
  return diff
}

/**
 * Projects carousel showcase:
 * - Centered card is full size and in focus; clicking it opens ProjectModal.
 * - Adjacent cards peek on the left and right, smaller and lightly transparent;
 *   clicking one brings it to the center.
 * - Left/right chevron arrows and a bottom horizontal pill bar control navigation.
 */
function ProjectsSection() {
  const { lang, t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [selected, setSelected] = useState<Project | null>(null)
  // Stable function, so the modal's effect doesn't re-run on every render
  const closeModal = useCallback(() => setSelected(null), [])

  const total = projects.length
  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    }
  }

  const activeProject = projects[activeIndex]

  return (
    <Section id="projects" tone="ivory-flip" compact>
      <SectionDivider />

      <Container>
        <Reveal>
          <SectionHeading id="projects" title={t.projects.title} />
        </Reveal>
      </Container>

      <Reveal delay={0.08} className="mt-10 lg:mt-14">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t.projects.carousel.label}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="relative mx-auto w-full max-w-[90rem] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          {/* Carousel stage */}
          <div className="relative py-4">
            {/* Invisible spacer matching the active card's natural height across breakpoints */}
            <div
              aria-hidden
              className="pointer-events-none invisible mx-auto w-[calc(100%-3.5rem)] max-w-4xl sm:w-[80%] md:w-[72%] lg:w-[66%]"
            >
              <ProjectCard
                title={activeProject.content?.title ?? placeholderTitle}
                content={activeProject.content}
                thumbnailLabel={t.projects.thumbnail}
                isActive
                focusLabel=""
                onAction={() => {}}
              />
            </div>

            {/* Positioned project cards */}
            {projects.map((project, index) => {
              const diff = getCyclicOffset(index, activeIndex, total)
              const isActive = diff === 0
              const isLeft = diff === -1
              const isRight = diff === 1
              const isHidden = Math.abs(diff) > 1
              const title = project.content?.title ?? placeholderTitle

              let positionClass =
                'z-0 scale-75 opacity-0 pointer-events-none translate-x-[140%]'
              if (isActive) {
                positionClass = 'z-20 -translate-x-1/2 scale-100 opacity-100'
              } else if (isRight) {
                positionClass =
                  'z-10 translate-x-[26%] sm:translate-x-[32%] md:translate-x-[34%] scale-[0.82] opacity-40 hover:opacity-65'
              } else if (isLeft) {
                positionClass =
                  'z-10 -translate-x-[126%] sm:-translate-x-[132%] md:-translate-x-[134%] scale-[0.82] opacity-40 hover:opacity-65'
              } else if (diff < 0) {
                positionClass =
                  'z-0 scale-75 opacity-0 pointer-events-none -translate-x-[240%]'
              }

              return (
                <div
                  key={project.id}
                  aria-hidden={isHidden}
                  className={`absolute top-4 left-1/2 w-[calc(100%-3.5rem)] max-w-4xl transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:w-[80%] md:w-[72%] lg:w-[66%] ${positionClass}`}
                >
                  <ProjectCard
                    title={title}
                    content={project.content}
                    thumbnailLabel={t.projects.thumbnail}
                    isActive={isActive}
                    focusLabel={`${t.projects.carousel.goTo} ${index + 1}: ${title[lang]}`}
                    onAction={isActive ? () => setSelected(project) : () => setActiveIndex(index)}
                  />
                </div>
              )
            })}

            {/* Left / Right navigation arrows */}
            <button
              type="button"
              aria-label={t.projects.carousel.previous}
              onClick={goPrev}
              className="absolute top-1/2 left-1.5 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-violet/30 bg-galaxy-deep/85 text-bright shadow-lg backdrop-blur-sm transition-[transform,background-color,border-color] duration-200 hover:scale-105 hover:border-violet/70 hover:bg-galaxy sm:left-4 sm:size-12 md:left-8"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 sm:size-6"
                aria-hidden
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              aria-label={t.projects.carousel.next}
              onClick={goNext}
              className="absolute top-1/2 right-1.5 z-30 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-violet/30 bg-galaxy-deep/85 text-bright shadow-lg backdrop-blur-sm transition-[transform,background-color,border-color] duration-200 hover:scale-105 hover:border-violet/70 hover:bg-galaxy sm:right-4 sm:size-12 md:right-8"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 sm:size-6"
                aria-hidden
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Bottom horizontal indicator bar (Steam-style pill segments) */}
          <div className="mt-4 flex items-center justify-center gap-1.5 pb-2">
            {projects.map((project, index) => {
              const isActive = index === activeIndex
              const title = project.content?.title[lang] ?? `${t.projects.placeholderTitle} ${index + 1}`
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`${t.projects.carousel.goTo} ${index + 1}: ${title}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setActiveIndex(index)}
                  className="group py-2 px-0.5 focus-visible:outline-none"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                      isActive
                        ? 'w-8 bg-bright'
                        : 'w-4 bg-bright/25 group-hover:bg-bright/50'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <ProjectModal project={selected} onClose={closeModal} />
    </Section>
  )
}

export default ProjectsSection
