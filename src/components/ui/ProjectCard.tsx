import type { ProjectContent } from '../../data/projects.ts'
import { useLanguage } from '../../i18n/languageContext.ts'
import type { Localized } from '../../i18n/translations.ts'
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

/**
  Showcase project card with heavy visual emphasis (picture-dominated):
  - Large main visual image filling ~78% of the card area
  - Compact side bar with title, category meta, and technology badges
  - No description paragraph, no role blurb, and no "view project" button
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
      className={`group relative overflow-hidden rounded-2xl border-2 bg-galaxy-deep/95 shadow-2xl transition-[border-color,box-shadow] duration-300 ease-out ${
        isActive
          ? 'cursor-pointer border-violet/50 shadow-violet/25 hover:border-violet/75'
          : 'cursor-pointer border-violet/20 shadow-galaxy/20 hover:border-violet/40'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[3.2fr_1fr]">
        {/* Main visual image (takes ~76% - 80% of card width on desktop) */}
        <div className="relative overflow-hidden bg-galaxy/40 min-h-[16rem] sm:min-h-[22rem] lg:min-h-[28rem]">
          <PlaceholderMedia
            label={thumbnailLabel}
            className="aspect-16/9 size-full rounded-none border-0 bg-galaxy/50"
          />
          <span
            aria-hidden
            className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-galaxy transition-transform duration-500 ${
              isActive ? 'scale-x-0 group-hover:scale-x-100' : 'scale-x-0'
            }`}
          />
        </div>

        {/* Compact side panel (Title, Category, Tech stack badges - NO description, NO role, NO view button) */}
        <div className="flex flex-col justify-between gap-4 bg-galaxy-deep/95 p-5 md:p-6 border-t border-violet/15 md:border-t-0 md:border-l">
          <div className="space-y-3">
            <LangStack itemClassName="self-start">
              {(_, l) => (
                <h3 className="font-display text-xl font-bold text-bright sm:text-2xl leading-snug">
                  <button
                    type="button"
                    aria-haspopup={isActive ? 'dialog' : undefined}
                    aria-label={isActive ? undefined : focusLabel}
                    onClick={onAction}
                    className="text-left outline-none hover:text-teal-soft transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                  >
                    {title[l]}
                  </button>
                </h3>
              )}
            </LangStack>

            {content?.meta && (
              <p className="text-xs font-semibold tracking-wide text-teal-deep uppercase">
                {content.meta[lang]}
              </p>
            )}
          </div>

          {/* Tech stack badges at bottom of panel */}
          {content && content.tech.length > 0 && (
            <div className="space-y-2 pt-2">
              <ul className="flex flex-wrap gap-1.5" aria-label={content.tech.join(', ')}>
                {content.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-violet/30 bg-galaxy/80 px-2.5 py-1 text-xs font-medium text-bright/90"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
