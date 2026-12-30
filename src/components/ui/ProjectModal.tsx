import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../../data/projects.ts'
import { useLanguage } from '../../i18n/languageContext.ts'
import LangStack from './LangStack.tsx'
import { PlaceholderMedia } from './Placeholder.tsx'

type ProjectModalProps = {
  /** Selected project, or null if modal is closed. */
  project: Project | null
  onClose: () => void
}

/**
 * Steam-style project showcase modal (after clicking a project card):
 * - Left column: Large video/photo media player screen with inner arrows,
 *   video progress bar & player control icons (play, volume, time, settings, fullscreen),
 *   and bottom thumbnail gallery strip with thumbnail navigation arrows.
 * - Right column: Artwork banner header, project description, metadata table (overview, release period, developer role),
 *   and "Popular user-defined tags for this product" badges with '+' button.
 */
function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage()
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [prevProjectId, setPrevProjectId] = useState<string | null>(null)

  // Reset slide state when selected project changes during render
  if (project && project.id !== prevProjectId) {
    setPrevProjectId(project.id)
    setActiveSlide(0)
    setIsPlaying(false)
  }

  // Lock body scroll while modal is open
  useEffect(() => {
    if (!project) return
    const originalBodyOverflow = document.body.style.overflow
    const originalHtmlOverflow = document.documentElement.style.overflow
    const originalBodyPaddingRight = document.body.style.paddingRight

    // Prevent scrollbar shift by preserving space
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`
    }

    return () => {
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overflow = originalHtmlOverflow
      document.body.style.paddingRight = originalBodyPaddingRight
    }
  }, [project])

  // Close modal on Escape key press
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  const content = project.content
  const title = content?.title ?? { en: 'Project Details', de: 'Projektdetails' }
  const totalSlides = 5

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides)
  }

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="steam-modal-title"
      className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-galaxy-deep/85 backdrop-blur-md overflow-y-auto"
    >
      {/* Backdrop overlay button */}
      <button
        type="button"
        aria-label={t.projects.modal.close}
        onClick={onClose}
        className="fixed inset-0 size-full cursor-default bg-transparent focus:outline-none"
      />

      {/* Steam Showcase Container */}
      <div className="relative z-10 my-auto w-full max-w-6xl overflow-hidden rounded-xl border border-violet/30 bg-[#0b1018] shadow-2xl text-bright">
        {/* Steam-style Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#16202d] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" aria-hidden />
            <h2 id="steam-modal-title" className="font-display text-base sm:text-lg font-bold text-bright tracking-wide">
              {title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.modal.close}
            className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-bright/70 hover:bg-white/15 hover:text-bright transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Main 2-Column Steam Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr]">
          {/* LEFT COLUMN: Media Showcase Stage & Player */}
          <div className="flex flex-col bg-[#070b11] p-3 sm:p-5 border-b lg:border-b-0 lg:border-r border-white/10">
            {/* Main Visual Player Display */}
            <div className="relative group overflow-hidden rounded-t-lg bg-black/60 aspect-16/9 flex items-center justify-center">
              <PlaceholderMedia
                label={`${t.projects.thumbnail} ${activeSlide + 1}`}
                className="size-full rounded-none border-0"
              />

              {/* Inner Left / Right Chevrons */}
              <button
                type="button"
                aria-label="Previous slide"
                onClick={handlePrevSlide}
                className="absolute left-2 top-1/2 -translate-y-1/2 grid size-10 sm:size-12 place-items-center rounded-md bg-black/50 text-white/80 hover:bg-black/80 hover:text-white transition-all opacity-80 group-hover:opacity-100"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-6" aria-hidden>
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={handleNextSlide}
                className="absolute right-2 top-1/2 -translate-y-1/2 grid size-10 sm:size-12 place-items-center rounded-md bg-black/50 text-white/80 hover:bg-black/80 hover:text-white transition-all opacity-80 group-hover:opacity-100"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-6" aria-hidden>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              {/* Steam Media Control Bar */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-black/90 via-black/70 to-transparent pt-4">
                {/* Progress Bar */}
                <div className="relative h-1.5 w-full bg-white/20">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-300"
                    style={{ width: `${((activeSlide + 1) / totalSlides) * 100}%` }}
                  />
                </div>

                {/* Player Control Icons */}
                <div className="flex items-center justify-between px-3 py-2 text-xs sm:text-sm text-white/80">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="hover:text-cyan-400 transition-colors"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
                          <rect x="6" y="4" width="4" height="16" />
                          <rect x="14" y="4" width="4" height="16" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="hover:text-cyan-400 transition-colors"
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
                          <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
                          <path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                        </svg>
                      )}
                    </button>

                    <span className="font-mono text-xs text-white/70">
                      0:0{activeSlide + 1} / 1:29
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-white/70">
                    <button type="button" aria-label="Settings" className="hover:text-white">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
                        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                    <button type="button" aria-label="Cinema mode" className="hover:text-white">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                      </svg>
                    </button>
                    <button type="button" aria-label="Fullscreen" className="hover:text-white">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden>
                        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip (Steam-style) */}
            <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
              {Array.from({ length: totalSlides }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`relative aspect-16/9 w-20 sm:w-24 shrink-0 overflow-hidden rounded bg-black/60 transition-all ${
                    activeSlide === idx
                      ? 'border-2 border-cyan-400 ring-2 ring-cyan-400/30'
                      : 'border border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <PlaceholderMedia label={`${idx + 1}`} className="size-full rounded-none border-0 text-[10px]" />
                  {idx === 0 && (
                    <span className="absolute inset-0 grid place-items-center bg-black/40 text-white">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Bottom thumbnail scroll bar arrows */}
            <div className="mt-2 flex items-center justify-between bg-[#121922] px-3 py-1.5 rounded text-xs text-white/60">
              <button
                type="button"
                onClick={handlePrevSlide}
                className="hover:text-white px-2 py-0.5 rounded bg-white/5"
              >
                ‹
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      activeSlide === idx ? 'w-4 bg-cyan-400' : 'w-1.5 bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNextSlide}
                className="hover:text-white px-2 py-0.5 rounded bg-white/5"
              >
                ›
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Project Info & Spotlight Panel */}
          <div className="flex flex-col justify-between bg-[#0e141d] p-4 sm:p-6 gap-6">
            <div className="space-y-5">
              {/* Top Visual Header Artwork Banner */}
              <div className="relative overflow-hidden rounded-lg bg-black/50 aspect-21/9 border border-white/10">
                <PlaceholderMedia
                  label={title[lang]}
                  className="size-full rounded-none border-0 font-display font-bold"
                />
              </div>

              {/* Project Description Paragraph */}
              {content?.description && (
                <LangStack itemClassName="text-sm leading-relaxed text-bright/85">
                  {(_, l) => <p>{content.description[l]}</p>}
                </LangStack>
              )}

              {/* Metadata Table (Steam style) */}
              <div className="space-y-2 border-y border-white/10 py-3 text-xs sm:text-sm">
                <div className="grid grid-cols-[110px_1fr] items-center">
                  <span className="text-white/50 uppercase font-semibold">{t.projects.details.overview}:</span>
                  <span className="font-medium text-cyan-400">{content?.meta[lang] ?? '[Project Overview]'}</span>
                </div>
                <div className="grid grid-cols-[110px_1fr] items-center">
                  <span className="text-white/50 uppercase font-semibold">{t.projects.details.period}:</span>
                  <span className="text-white/80">[20XX]</span>
                </div>
                {content?.role && (
                  <div className="grid grid-cols-[110px_1fr] items-center">
                    <span className="text-white/50 uppercase font-semibold">{t.projects.details.role}:</span>
                    <LangStack itemClassName="text-teal-soft font-medium">
                      {(_, l) => <span>{content.role[l]}</span>}
                    </LangStack>
                  </div>
                )}
              </div>
            </div>

            {/* Popular User-Defined Tags Section */}
            {content && content.tech.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <p className="text-xs text-white/50 font-medium">
                  {t.projects.details.popularTags}
                </p>
                <div className="flex flex-wrap gap-1.5" aria-label={content.tech.join(', ')}>
                  {content.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#1d2733] border border-cyan-500/20 px-2.5 py-1 text-xs text-cyan-300 font-medium hover:bg-cyan-950/40 hover:border-cyan-400 transition-colors cursor-pointer"
                    >
                      {tech}
                    </span>
                  ))}
                  <span className="rounded bg-[#1d2733] border border-white/10 px-2 py-1 text-xs text-white/50">
                    +
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default ProjectModal