import type { SectionId } from '../../data/sections.ts'

type SectionHeadingProps = {
  id: SectionId
  title: string
  className?: string
}

/**
 * Section title matching the PDF portfolio: left-aligned heading with a fading
 * horizontal accent line extending to the right.
 * Its id ("about-title" …) labels the surrounding <section> (see Section.tsx).
 */
function SectionHeading({ id, title, className = '' }: SectionHeadingProps) {
  return (
    <h2
      id={`${id}-title`}
      className={`flex items-center gap-4 text-heading font-semibold text-bright ${className}`}
    >
      <span className="shrink-0">{title}</span>
      <span
        aria-hidden
        className="h-[1.5px] flex-1 bg-linear-to-r from-violet/75 via-violet/15 via-75% to-transparent"
      />
    </h2>
  )
}

export default SectionHeading
