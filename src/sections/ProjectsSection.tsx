import Container from '../components/layout/Container.tsx'
import Grid from '../components/layout/Grid.tsx'
import Section from '../components/layout/Section.tsx'
import LangStack from '../components/ui/LangStack.tsx'
import Reveal from '../components/ui/Reveal.tsx'
import RichText from '../components/ui/RichText.tsx'
import SectionHeading from '../components/ui/SectionHeading.tsx'
import { projects } from '../data/projects.ts'
import { useLanguage } from '../i18n/languageContext.ts'
import { externalLinkProps } from '../utils/links.ts'

/**
 * Projects showcase modeled on the PDF portfolio:
 * vertical editorial layout with year, title, overview & role text,
 * a two-column split (takeaway/links/tech icons + screenshots),
 * and placeholder frames for sample projects.
 */
function ProjectsSection() {
  const { lang, t } = useLanguage()

  return (
    <Section id="projects" compact>
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
            <Reveal>
              <SectionHeading id="projects" title={t.projects.title} />
            </Reveal>

            <div className="mt-10 md:mt-12">
              {projects.map((project, index) => (
                <article
                  key={project.id}
                  className={index > 0 ? 'mt-14 border-t border-line/60 pt-14 md:mt-16 md:pt-16' : ''}
                >
                  <Reveal delay={0.05}>
                    {/* Top project info */}
                    <div>
                      <div className="text-sm font-semibold tabular-nums text-teal-deep">
                        {project.year}
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-bright sm:text-3xl">
                        {project.title[lang]}
                      </h3>

                      <LangStack className="mt-4">
                        {(_, code) => (
                          <>
                            <p className="text-base leading-relaxed text-muted">
                              <RichText text={project.description[code]} />
                            </p>
                            <p className="mt-3 text-base leading-relaxed text-muted">
                              <RichText text={project.role[code]} />
                            </p>
                          </>
                        )}
                      </LangStack>
                    </div>

                    {/* Two-column split: takeaway/links/tech + media */}
                    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10">
                      <div>
                        <LangStack>
                          {(_, code) => (
                            <p className="text-base leading-relaxed text-muted">
                              <RichText text={project.takeaway[code]} />
                            </p>
                          )}
                        </LangStack>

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
                          : Array.from({ length: project.placeholderCount ?? 1 }).map((_, i) => (
                              <div
                                key={i}
                                className="flex aspect-16/10 w-full items-center justify-center rounded-xl border border-white/12 bg-violet/10 text-xs font-semibold tracking-[0.16em] text-muted/80 uppercase"
                              >
                                {t.projects.previewPlaceholder}
                              </div>
                            ))}
                      </div>
                    </div>
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}

export default ProjectsSection
