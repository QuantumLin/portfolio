import Container from '../components/layout/Container.tsx'
import Grid from '../components/layout/Grid.tsx'
import Section from '../components/layout/Section.tsx'
import LangLabel from '../components/ui/LangLabel.tsx'
import LangStack from '../components/ui/LangStack.tsx'
import Reveal from '../components/ui/Reveal.tsx'
import RichText from '../components/ui/RichText.tsx'
import SectionHeading from '../components/ui/SectionHeading.tsx'
import { useLanguage } from '../i18n/languageContext.ts'
import { localized } from '../i18n/translations.ts'

const timelineIndices = [0, 1, 2] as const
const timelinePeriods = timelineIndices.map((index) =>
  localized((tr) => tr.about.timeline.items[index].period),
)

function AboutSection() {
  const { t } = useLanguage()

  return (
    <Section id="about" compact>
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
            {/* Section heading (left-aligned with trailing fading line) */}
            <Reveal>
              <SectionHeading id="about" title={t.about.title} />
            </Reveal>

            {/* Timeline (first, modeled on the PDF portfolio) */}
            <div className="mx-auto mt-8 max-w-3xl md:mt-10">
              <Reveal delay={0.06}>
                <h3 className="text-label font-semibold text-teal-deep">
                  {t.about.timeline.title}
                </h3>
              </Reveal>

              <ol className="mt-6 flex flex-col">
                {timelineIndices.map((index) => {
                  const isLast = index === timelineIndices.length - 1
                  return (
                    <li key={index}>
                      <Reveal delay={0.1 + index * 0.08}>
                        <div className="group grid grid-cols-[1.25rem_1fr] gap-x-4 sm:grid-cols-[7.5rem_1.5rem_1fr] sm:gap-x-3">
                          {/* Year label */}
                          <div className="col-start-2 row-start-1 mb-1 sm:col-start-1 sm:row-start-1 sm:mb-0 sm:pt-[0.15rem] sm:text-right">
                            <span className="inline-block whitespace-nowrap font-sans text-xs font-semibold tracking-wider tabular-nums text-teal-deep sm:text-sm sm:tracking-normal">
                              <LangLabel text={timelinePeriods[index]} className="text-left sm:text-right" />
                            </span>
                          </div>

                          {/* Vertical rail & accent dot */}
                          <div
                            aria-hidden
                            className="col-start-1 row-start-1 row-span-2 flex flex-col items-center sm:col-start-2 sm:row-span-1"
                          >
                            <span
                              className={`mt-[0.3rem] sm:mt-[0.45rem] size-2.5 shrink-0 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                                isLast
                                  ? 'bg-violet ring-4 ring-violet/35 shadow-[0_0_10px_rgba(124,92,255,0.65)] group-hover:bg-teal-deep group-hover:ring-teal-deep/30'
                                  : 'bg-violet ring-4 ring-violet/25 group-hover:bg-teal-deep/90 group-hover:ring-teal-deep/25'
                              }`}
                            />
                            {!isLast && <span className="mt-2 mb-0.5 w-px flex-1 bg-line" />}
                          </div>

                          {/* Milestone description */}
                          <div
                            className={`col-start-2 row-start-2 min-w-0 text-base leading-relaxed text-muted sm:col-start-3 sm:row-start-1 ${
                              isLast ? '' : 'pb-7 sm:pb-8'
                            }`}
                          >
                            <LangStack>
                              {(tr) => (
                                <p>
                                  <RichText text={tr.about.timeline.items[index].text} />
                                </p>
                              )}
                            </LangStack>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  )
                })}
              </ol>
            </div>

            {/* About me text (below the timeline) */}
            <div className="mx-auto mt-10 max-w-3xl md:mt-12">
              <Reveal delay={0.18}>
                <LangStack>
                  {(tr) => (
                    <div className="space-y-4 text-base leading-relaxed text-muted md:text-[1.0625rem]">
                      {tr.about.paragraphs.map((paragraph) => (
                        <p key={paragraph}>
                          <RichText text={paragraph} />
                        </p>
                      ))}
                    </div>
                  )}
                </LangStack>
              </Reveal>
            </div>

            {/* Tech Stack (from the PDF portfolio) */}
            <div className="mx-auto mt-10 max-w-3xl md:mt-12">
              <Reveal delay={0.22}>
                <h3 className="text-label font-semibold text-teal-deep">
                  {t.about.stack.title}
                </h3>
                <LangStack className="mt-2">
                  {(tr) => (
                    <>
                      <p className="text-sm text-muted/80">{tr.about.stack.note}</p>
                      <dl className="mt-4 grid gap-3">
                        {tr.about.stack.rows.map((row) => (
                          <div
                            key={row.category}
                            className="grid grid-cols-1 gap-y-0.5 sm:grid-cols-[9.5rem_1fr] sm:items-baseline sm:gap-x-4"
                          >
                            <dt className="font-sans text-xs font-semibold tracking-wider text-teal-deep sm:text-sm sm:tracking-normal">
                              {row.category}
                            </dt>
                            <dd className="text-base leading-relaxed text-ivory">{row.items}</dd>
                          </div>
                        ))}
                      </dl>
                    </>
                  )}
                </LangStack>
              </Reveal>
            </div>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}

export default AboutSection
