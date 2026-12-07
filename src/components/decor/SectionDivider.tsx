/**
 * Straight solid divider at the top edge of a section, marking the border
 * between two neighbouring sections. Colour: --color-divider in src/styles/index.css.
 * Place it as the first child of a <Section>.
 */
function SectionDivider() {
  return <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-divider" />
}

export default SectionDivider
