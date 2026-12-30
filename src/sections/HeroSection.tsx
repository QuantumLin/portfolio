import { motion } from 'motion/react'
import avatarImg from '../assets/avatar.png'
import avatarSplash from '../assets/avatar-splash.svg'
import Container from '../components/layout/Container.tsx'
import Grid from '../components/layout/Grid.tsx'
import Button from '../components/ui/Button.tsx'
import ContactIcon from '../components/ui/ContactIcon.tsx'
import LangLabel from '../components/ui/LangLabel.tsx'
import LangStack from '../components/ui/LangStack.tsx'
import RichText from '../components/ui/RichText.tsx'
import { contact } from '../data/contact.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { localized } from '../i18n/translations.ts'
import { externalLinkProps } from '../utils/links.ts'
import { EASE_OUT } from '../utils/motion.ts'

const primaryCta = localized((t) => t.hero.primaryCta)

/**
 * Start screen: name, tagline, primary button and contact icon links on the left,
 * clean avatar on the right (stacked on phones/tablets). Fills at least the whole screen.
 */
function HeroSection() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate flex min-h-dvh items-center overflow-hidden pt-[calc(var(--spacing-nav)+3rem)] pb-20 lg:pt-[calc(var(--spacing-nav)+4rem)]"
    >
      <Container>
        {/* Columns 2–6 (text) and 7–11 (avatar): two symmetrical 5-column halves with 1 empty column on each outer edge */}
        <Grid className="items-center gap-y-16">
          <motion.div
            className="relative col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-2"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            {/* Block as wide as the widest tagline of ALL languages, so the name sits at the
                same position in every language; the active tagline is centered below it
                (from md – phones stay left-aligned because the tagline wraps there). */}
            <div className="mx-auto w-fit max-w-full">
              <h1 id="home-title" className="text-display font-semibold text-bright md:text-center">
                Daniel
                <br />
                Dang
              </h1>

              <LangStack className="mt-8 max-w-xl" itemClassName="md:justify-self-center md:text-center">
                {(tr) => (
                  <p className="text-lg leading-relaxed text-balance text-muted/90 md:text-xl">
                    <RichText text={tr.hero.tagline} />
                  </p>
                )}
              </LangStack>

              {/* Primary CTA + Email / GitHub icon links */}
              <div className="mt-12 flex flex-wrap items-center gap-4 md:justify-center">
                <Button href="#projects">
                  <LangLabel text={primaryCta} />
                </Button>
                <ul aria-label={t.contact.title} className="flex items-center gap-3">
                  {contact.email && (
                    <li>
                      <a
                        href={`mailto:${contact.email}`}
                        aria-label={`${t.contact.channels.email}: ${contact.email}`}
                        title={contact.email}
                        className="grid size-12 place-items-center rounded-full border border-teal/50 bg-teal/15 text-teal-deep shadow-md shadow-teal/15 transition duration-300 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-teal-deep hover:bg-teal hover:text-galaxy-deep hover:shadow-lg hover:shadow-teal/30"
                      >
                        <ContactIcon channel="email" className="size-5" />
                      </a>
                    </li>
                  )}
                  {contact.github && (
                    <li>
                      <a
                        href={contact.github}
                        {...externalLinkProps}
                        aria-label={`${t.contact.channels.github}: ${contact.github}`}
                        title={contact.github}
                        className="grid size-12 place-items-center rounded-full border border-teal/50 bg-teal/15 text-teal-deep shadow-md shadow-teal/15 transition duration-300 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-teal-deep hover:bg-teal hover:text-galaxy-deep hover:shadow-lg hover:shadow-teal/30"
                      >
                        <ContactIcon channel="github" className="size-5" />
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-7"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
          >
            <div className="relative mx-auto w-full max-w-60 sm:max-w-72 lg:max-w-xs">
              <img
                src={avatarSplash}
                alt=""
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[138%] max-w-none -translate-x-[46%] -translate-y-[46%] select-none"
              />
              <img
                src={avatarImg}
                alt={t.hero.portrait}
                className="relative z-10 w-full object-contain drop-shadow-[0_16px_32px_rgba(15,13,26,0.45)]"
              />
            </div>
          </motion.div>
        </Grid>
      </Container>

      <ScrollArrow label={t.a11y.scrollToAbout} />
    </section>
  )
}

/** Long, static arrow at the bottom left that links to the About section (tablet and up). */
function ScrollArrow({ label }: { label: string }) {
  return (
    <a
      href="#about"
      aria-label={label}
      className="group absolute bottom-4 left-3 hidden flex-col items-center text-violet md:flex xl:left-6"
    >
      <span aria-hidden className="h-32 w-0.5 rounded-full bg-linear-to-b from-violet/0 via-violet/80 to-violet lg:h-44" />
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="-mt-3.5 size-6 transition-transform duration-300 group-hover:translate-y-1"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </a>
  )
}

export default HeroSection
