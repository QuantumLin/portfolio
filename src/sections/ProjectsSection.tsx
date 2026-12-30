import { useCallback, useState, type KeyboardEvent } from 'react'
import Container from '../components/layout/Container.tsx'
import Grid from '../components/layout/Grid.tsx'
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
 * - Significantly bigger stage and picture-heavy card layout.
 * - Centered card is full size and in focus; clicking it opens the Steam-style ProjectModal.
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
    <Section id="projects" compact>
      <Container>
        <Grid>
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
            <SectionHeading id="projects" title={t.projects.title} />
          </Reveal>
        </Grid>
      </Container>

      <Reveal delay={0.08} className="mt-8 lg:mt-12">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t.projects.carousel.label}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="relative mx-auto w-full max-w-[96rem] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          {/* Carousel stage */}
          <div className="relative py-4">
            {/* Invisible spacer matching the active card's natural height across breakpoints */}
            <div
              aria-hidden
              className="pointer-events-none invisible mx-auto w-[calc(100%-2rem)] max-w-5xl lg:max-w-6xl sm:w-[84%] md:w-[78%] lg:w-[74%]"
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
                  'z-10 translate-x-[26%] sm:translate-x-[32%] md:translate-x-[36%] scale-[0.82] opacity-40 hover:opacity-70'
              } else if (isLeft) {
                positionClass =
                  'z-10 -translate-x-[126%] sm:-translate-x-[132%] md:-translate-x-[136%] scale-[0.82] opacity-40 hover:opacity-70'
              } else if (diff < 0) {
                positionClass =
                  'z-0 scale-75 opacity-0 pointer-events-none -translate-x-[240%]'
              }

              return (
                <div
                  key={project.id}
                  aria-hidden={isHidden}
                  className={`absolute top-4 left-1/2 w-[calc(100%-2rem)] max-w-5xl lg:max-w-6xl transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:w-[84%] md:w-[78%] lg:w-[74%] ${positionClass}`}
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
              className="absolute top-1/2 left-2 z-30 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-violet/40 bg-galaxy-deep/90 text-bright shadow-2xl backdrop-blur-md transition-[transform,background-color,border-color] duration-200 hover:scale-110 hover:border-violet hover:bg-galaxy sm:left-6 sm:size-14 md:left-10"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 sm:size-7"
                aria-hidden
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              aria-label={t.projects.carousel.next}
              onClick={goNext}
              className="absolute top-1/2 right-2 z-30 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-violet/40 bg-galaxy-deep/90 text-bright shadow-2xl backdrop-blur-md transition-[transform,background-color,border-color] duration-200 hover:scale-110 hover:border-violet hover:bg-galaxy sm:right-6 sm:size-14 md:right-10"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 sm:size-7"
                aria-hidden
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Bottom horizontal indicator bar (Steam-style pill segments) */}
          <div className="mt-4 flex items-center justify-center gap-2 pb-2">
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
                  className="group py-2 px-1 focus-visible:outline-none"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                      isActive
                        ? 'w-10 bg-bright'
                        : 'w-5 bg-bright/25 group-hover:bg-bright/50'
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
