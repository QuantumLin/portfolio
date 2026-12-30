import { useState } from 'react'
import Container from '../components/layout/Container.tsx'
import Grid from '../components/layout/Grid.tsx'
import Section from '../components/layout/Section.tsx'
import Reveal from '../components/ui/Reveal.tsx'
import RichText from '../components/ui/RichText.tsx'
import SectionHeading from '../components/ui/SectionHeading.tsx'
import { projects } from '../data/projects.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { externalLinkProps } from '../utils/links.ts'

/**
 * Projects showcase modeled on the PDF portfolio:
 * each project is an independently expandable/collapsible disclosure element
 * so any combination of projects can be open or collapsed at once.
 */
function ProjectsSection() {
  const { lang, t } = useLanguage()
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    projects[0] ? { [projects[0].id]: true } : {},
  )

  const toggleProject = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <Section id="projects" compact>
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
            <Reveal>
              <SectionHeading id="projects" title={t.projects.title} />
            </Reveal>

            <div className="mt-8 divide-y divide-line/60 border-b border-line/60 md:mt-10">
              {projects.map((project) => {
                const isOpen = Boolean(openIds[project.id])
                const headingId = `project-heading-${project.id}`
                const panelId = `project-panel-${project.id}`

                return (
                  <article key={project.id}>
                    <Reveal delay={0.05}>
                      <h3>
                        <button
                          id={headingId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleProject(project.id)}
                          className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left focus-visible:outline-offset-4 sm:py-7"
                        >
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold tabular-nums text-teal-deep">
                              {project.year}
                            </span>
                            <span className="mt-1.5 block font-display text-2xl font-semibold text-bright transition-colors motion-reduce:transition-none group-hover:text-teal-soft sm:text-3xl">
                              {project.title[lang]}
                            </span>
                          </span>

                          <span
                            aria-hidden
                            className="grid size-9 shrink-0 place-items-center rounded-full border border-violet/35 bg-violet/10 text-teal-deep transition-colors motion-reduce:transition-none group-hover:border-teal/60 group-hover:bg-teal/15"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.25"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={`size-5 transition-transform duration-300 motion-reduce:transition-none ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={headingId}
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-0.5 pt-1 pb-8 sm:pt-2 sm:pb-10">
                            {/* Overview & role */}
                            <div>
                              <p className="text-base leading-relaxed text-muted">
                                <RichText text={project.description[lang]} />
                              </p>
                              <p className="mt-3 text-base leading-relaxed text-muted">
                                <RichText text={project.role[lang]} />
                              </p>
                            </div>

                            {/* Two-column split: takeaway/links/tech + media */}
                            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10">
                              <div>
                                <p className="text-base leading-relaxed text-muted">
                                  <RichText text={project.takeaway[lang]} />
                                </p>

                                {project.links && project.links.length > 0 && (
                                  <div className="mt-5 space-y-2">
                                    {project.links.map((link) => (
                                      <p key={link.href} className="text-base leading-relaxed">
                                        <span className="block font-semibold text-ivory">
                                          {link.label[lang]}
                                        </span>
                                        <a
                                          href={link.href}
                                          {...externalLinkProps}
                                          className="inline-block border-b border-teal-deep/35 pb-0.5 text-teal-deep transition-colors motion-reduce:transition-none hover:border-teal-deep hover:text-teal-soft"
                                        >
                                          {link.display}
                                        </a>
                                      </p>
                                    ))}
                                  </div>
                                )}

                                {project.tech.length > 0 && (
                                  <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                    {project.tech.map((item) => (
                                      <li key={item.name}>
                                        <span className="inline-flex items-center gap-2 text-sm font-medium text-ivory">
                                          <img
                                            src={item.icon}
                                            alt=""
                                            aria-hidden
                                            className="h-5 w-auto"
                                          />
                                          {item.name}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>

                              <div className="grid gap-5">
                                {project.images && project.images.length > 0
                                  ? project.images.map((image) => (
                                      <img
                                        key={image.src}
                                        src={image.src}
                                        alt={image.alt[lang]}
                                        loading="lazy"
                                        className="block h-auto w-full rounded-xl border border-white/12 shadow-lg shadow-black/35"
                                      />
                                    ))
                                  : Array.from({ length: project.placeholderCount ?? 1 }).map(
                                      (_, i) => (
                                        <div
                                          key={i}
                                          className="flex aspect-16/10 w-full items-center justify-center rounded-xl border border-white/12 bg-violet/10 text-xs font-semibold tracking-[0.16em] text-muted/80 uppercase"
                                        >
                                          {t.projects.previewPlaceholder}
                                        </div>
                                      ),
                                    )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </article>
                )
              })}
            </div>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}

export default ProjectsSection
