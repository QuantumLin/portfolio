import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { sectionIds, type SectionId } from '../../data/sections.ts'
import { useIdle } from '../../hooks/useIdle.ts'
import { useLanguage } from '../../i18n/languageContext.ts'

type SideNavProps = {
  active: SectionId
  visible: boolean
}

const NODE_GAP_REM = 2.75 // distance between nodes – keep in sync with gap-11 below (rem, so it scales with the layout)
const IDLE_TIMEOUT = 2000 // ms without activity before the nav fades out

/** Look of a node: the active one is a diamond, sections above it are filled, the rest are rings. */
const nodeStyles = {
  active: 'rotate-45 rounded-[3px] border-2 border-violet bg-violet',
  passed: 'border-2 border-teal bg-teal',
  upcoming: 'border-2 border-violet/40 bg-galaxy-deep group-hover:border-violet group-hover:bg-violet/20',
}

/**
 * Vertical "node line" on the left edge. Appears after leaving the hero and
 * fades out after a short period of inactivity (stays while hovered/focused).
 * The gradient track fills up to the active node.
 */
function SideNav({ active, visible }: SideNavProps) {
  const { t } = useLanguage()
  const activeIndex = sectionIds.indexOf(active)
  const idle = useIdle(IDLE_TIMEOUT)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const shown = visible && (!idle || hovered || focused)

  return (
    <AnimatePresence onExitComplete={() => setHovered(false)}>
      {shown && (
        <motion.nav
          aria-label={t.a11y.sectionNav}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
          }}
          // Sits inside the container's side gutter (lg: 40px), so it never covers grid content.
          className="fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 lg:block xl:left-6"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <div className="relative">
            {/* Track */}
            <span aria-hidden className="absolute inset-y-0 left-[7px] w-px bg-violet/40" />
            {/* Progress: full-length line scaled from the top. Animating a transform
                (instead of height) needs no layout measurement – Motion would otherwise
                reset the scroll position and cancel smooth in-page scrolling. */}
            <motion.span
              aria-hidden
              className="absolute top-0 left-[7px] w-px origin-top bg-linear-to-b from-violet to-teal"
              style={{ height: `${(sectionIds.length - 1) * NODE_GAP_REM}rem` }}
              initial={false}
              animate={{ scaleY: activeIndex / (sectionIds.length - 1) }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
            />

            <ul className="relative flex flex-col gap-11">
              {sectionIds.map((id, index) => {
                const isActive = id === active
                const isPassed = index < activeIndex
                const nodeState = isActive ? 'active' : isPassed ? 'passed' : 'upcoming'
                return (
                  <li key={id} className="flex h-0 items-center justify-start">
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className="group flex items-center gap-3 py-2"
                    >
                      <span
                        aria-hidden
                        className={`grid size-[15px] place-items-center rounded-full border transition-all duration-300 ${nodeStyles[nodeState]}`}
                      >
                        {isActive && <span className="size-[7px] rounded-[1px] bg-gradient-galaxy" />}
                      </span>
                      <span
                        // Labels show on hover/focus; the active one stays visible only on
                        // very wide screens where the gutter has room for it.
                        className={`rounded-full bg-galaxy-deep/95 px-2.5 py-1 whitespace-nowrap text-label shadow-sm shadow-galaxy/10 transition-all duration-300 ${
                          isActive ? 'text-bright 2xl:translate-x-0 2xl:opacity-100' : 'text-muted/90'
                        } -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100`}
                      >
                        {t.nav[id]}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

export default SideNav