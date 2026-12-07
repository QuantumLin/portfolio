import Container from '../components/layout/Container.tsx'
import Grid from '../components/layout/Grid.tsx'
import Section from '../components/layout/Section.tsx'
import LangStack from '../components/ui/LangStack.tsx'
import Reveal from '../components/ui/Reveal.tsx'
import RichText from '../components/ui/RichText.tsx'
import SectionHeading from '../components/ui/SectionHeading.tsx'
import SkillIcon from '../components/ui/SkillIcon.tsx'
import { useLanguage } from '../i18n/languageContext.ts'
import { skillCategories } from '../data/skills.ts'

function AboutSection() {
  const { t, lang } = useLanguage()

  return (
    <Section id="about" tone="purple-pink" compact className="min-h-[90vh] lg:min-h-[100vh]">
      <Container>
        <Grid className="gap-y-12 lg:gap-y-0 items-start lg:items-stretch">
          {/* LEFT HALF: About text */}
          <div className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-2 lg:row-start-1 flex flex-col justify-center min-h-[420px]">
            <Reveal>
              <SectionHeading id="about" title={t.about.title} />
            </Reveal>

            <Reveal delay={0.1} className="mt-6">
              <LangStack itemClassName="self-center">
                {(tr) => (
                  <>
                    <p className="font-display text-xl leading-snug font-medium text-pink-200 md:text-2xl">{tr.about.lead}</p>
                    <div className="mt-5 space-y-4 text-base leading-relaxed text-pink-100/90">
                      {tr.about.paragraphs.map((paragraph) => (
                        <p key={paragraph}>
                          <RichText text={paragraph} />
                        </p>
                      ))}
                    </div>
                  </>
                )}
              </LangStack>
            </Reveal>
          </div>

          {/* RIGHT HALF: Technical Skills */}
          <div className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-7 lg:row-start-1 flex flex-col justify-center min-h-[420px] pl-4 lg:pl-8 border-l border-pink-500/20">
            <Reveal delay={0.05}>
              <h2 className="font-display text-lg md:text-xl font-semibold text-pink-200 tracking-wide mb-5">
                {t.about.skillsTitle}
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="flex-1 overflow-hidden">
              <div className="space-y-5 max-h-full overflow-y-auto pr-2">
                {skillCategories.map((category, catIndex) => (
                  <div key={category.id} className={catIndex > 0 ? 'mt-6 pt-6 border-t border-pink-500/15' : ''}>
                    <Reveal delay={0.15 + catIndex * 0.05}>
                      <h3 className="text-label font-medium text-pink-300 mb-3 tracking-wider">
                        {typeof category.title === 'string' ? category.title : category.title[lang]}
                      </h3>
                    </Reveal>
                    <div className="flex flex-wrap gap-2.5 gap-y-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Reveal key={typeof skill.name === 'string' ? skill.name : skill.name[lang]} delay={0.2 + catIndex * 0.05 + skillIndex * 0.02}>
                          <button
                            type="button"
                            className="group inline-flex items-center gap-2 rounded-full px-3 py-1.5 bg-pink-500/10 border border-pink-500/20 text-pink-100/90 text-xs font-medium transition-all duration-300 hover:bg-linear-to-r hover:from-pink-500/30 hover:to-fuchsia-500/30 hover:border-pink-400/50 hover:text-bright hover:shadow-md hover:shadow-pink-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/50"
                            aria-label={typeof skill.name === 'string' ? skill.name : skill.name[lang]}
                          >
                            <SkillIcon
                              skill={skill}
                              className="size-4 text-pink-300 group-hover:text-bright transition-colors flex-shrink-0"
                            />
                            <span className="whitespace-nowrap">
                              {typeof skill.name === 'string' ? skill.name : skill.name[lang]}
                            </span>
                          </button>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}

export default AboutSection