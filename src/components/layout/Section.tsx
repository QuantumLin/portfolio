import type { ReactNode } from 'react'
import type { SectionId } from '../../data/sections.ts'

type SectionProps = {
  id: SectionId
  /** Use tighter vertical padding (for non-home sections) */
  compact?: boolean
  children: ReactNode
  className?: string
}

/**
 * Full-width page section with consistent vertical rhythm.
 * Transparent background so the unified site gradient flows seamlessly across sections.
 * Compact top padding (heading close to the edge), generous bottom padding.
 * scroll-margin keeps anchor jumps clear of the fixed navbar.
 */
function Section({ id, compact = false, children, className = '' }: SectionProps) {
  const topPadding = compact ? 'pt-(--spacing-section-top-compact)' : 'pt-(--spacing-section-top)'
  const bottomPadding = compact ? 'pb-(--spacing-section-compact)' : 'pb-(--spacing-section)'

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative isolate scroll-mt-(--spacing-nav) overflow-hidden ${topPadding} ${bottomPadding} ${className}`}
    >
      {children}
    </section>
  )
}

export default Section
