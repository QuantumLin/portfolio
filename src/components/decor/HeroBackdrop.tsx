/**
 * Clean full-bleed hero background matching the PDF portfolio gradient.
 */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-hero-mesh" />
    </div>
  )
}

export default HeroBackdrop
