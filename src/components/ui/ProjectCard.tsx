import type { ProjectContent } from '../../data/projects.ts'
import { useLanguage } from '../../i18n/languageContext.ts'
import { localized, type Localized } from '../../i18n/translations.ts'
import LangStack from './LangStack.tsx'
import { PlaceholderMedia } from './Placeholder.tsx'

type ProjectCardProps = {
  /** Card title per language. */
  title: Localized
  /** Optional project details (undefined for placeholder cards). */
  content?: ProjectContent
  /** Label shown on the placeholder thumbnail until a real image exists. */
  thumbnailLabel: string
  /** Whether this card is currently centered and in focus. */
  isActive: boolean
  /** Accessible label when clicking an adjacent card to focus it. */
  focusLabel: string
  onAction: () => void
}

const viewProjectLabel = localized((t) => t.projects.carousel.viewProject)

/**
 * Showcase project card inspired by a split media/details spotlight:
 * large preview media on the left, title, meta, summary, tech tags and
 * action cue on the right.
 *
 * When centered (`isActive`), clicking opens the project modal; when adjacent,
 * clicking brings this card into center focus.
 */
function ProjectCard({
  title,
  content,
  thumbnailLabel,
  isActive,
  focusLabel,
  onAction,
}: ProjectCardProps) {
  const { lang } = useLanguage()

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border-2 bg-galaxy-deep/90 transition-[border-color,box-shadow] duration-300 ease-out ${
        isActive
          ? 'cursor-pointer border-violet/45 shadow-2xl shadow-violet/20 hover:border-violet/70 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet'
          : 'cursor-pointer border-violet/15 shadow-lg shadow-galaxy/20 hover:border-violet/35'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr]">
        {/* Left: hero media */}
        <div className="relative overflow-hidden bg-galaxy/40">
          <PlaceholderMedia
            label={thumbnailLabel}
            className="aspect-16/10 size-full rounded-none bg-galaxy/40 md:min-h-[20rem]"
          />
          <span
            aria-hidden
            className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-galaxy transition-transform duration-500 ${
              isActive ? 'scale-x-0 group-hover:scale-x-100' : 'scale-x-0'
            }`}
          />
        </div>

        {/* Right: details panel */}
        <div className="flex flex-col justify-between gap-4 bg-galaxy-deep/95 p-5 sm:p-6">
          <div className="space-y-3">
            <LangStack itemClassName="self-start">
              {(_, l) => (
                <h3 className="font-display text-xl font-semibold text-bright sm:text-2xl">
                  <button
                    type="button"
                    aria-haspopup={isActive ? 'dialog' : undefined}
                    aria-label={isActive ? undefined : focusLabel}
                    onClick={onAction}
                    className="text-left outline-none after:absolute after:inset-0 after:rounded-3xl after:content-['']"
                  >
                    {title[l]}
                  </button>
                </h3>
              )}
            </LangStack>

            {content ? (
              <>
                <p className="text-xs font-medium text-teal-deep">{content.meta[lang]}</p>
                <p className="line-clamp-3 text-sm leading-relaxed text-muted">
                  {content.description[lang]}
                </p>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-muted/70">—</p>
            )}
          </div>

          <div className="space-y-3 pt-1">
            {content && content.tech.length > 0 && (
              <ul className="flex flex-wrap gap-1.5" aria-label={content.tech.join(', ')}>
                {content.tech.slice(0, 4).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-violet/25 bg-galaxy/70 px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex justify-end">
              <span
                aria-hidden
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-violet/45 bg-violet/20 text-bright group-hover:border-violet group-hover:bg-violet/35'
                    : 'border-violet/20 bg-galaxy/60 text-muted'
                }`}
              >
                {viewProjectLabel[lang]}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-3.5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
