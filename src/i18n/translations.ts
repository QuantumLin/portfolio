import type { SectionId } from '../data/sections.ts'

export const languages = ['en', 'de'] as const
export type Language = (typeof languages)[number]

/** A text in every site language, e.g. `{ en: 'Projects', de: 'Projekte' }`. */
export type Localized = Record<Language, string>

/**
 * All user-facing copy. `en` defines the shape; `de` must match it exactly
 * (enforced by the `Translation` type).
 * Rich strings support **bold** and [link text](#anchor) – see RichText.tsx.
 */
const en = {
  meta: {
    title: 'Daniel Dang – Portfolio',
    description: 'Portfolio of Daniel Dang – software, web development, design and media projects.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
  } satisfies Record<SectionId, string>,
  a11y: {
    mainNav: 'Main',
    sectionNav: 'Sections',
    languageSwitch: 'German',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    homeLink: 'Daniel Dang – Home',
    skipToContent: 'Skip to content',
    scrollToAbout: 'Scroll to About',
  },
  hero: {
    tagline: 'All things **software, web, design & media**.',
    primaryCta: 'View projects',
    secondaryCta: 'Find me',
    portrait: 'Portrait',
  },
  about: {
    title: 'About me',
    lead: "I'm Daniel Dang – part developer, part designer, part media maker.",
    paragraphs: [
      'I trained in **[Your Field / Background]** and am now studying **[Your Degree / Field]** in [Your City] – adding design, image, sound and storytelling to the mix.',
      'Every step of a project shapes the final result, so I care about how things look and feel as much as how they work. Take a look at my [projects](#projects) or [find me](#contact).',
    ],
    skillsTitle: 'Technical Skills',
    facts: {
      studying: {
        label: 'Studying',
        value: '[Your Degree / Field]',
        detail: '[Your University / Institution]',
        period: '[20XX – 20XX]',
      },
      background: {
        label: 'Background',
        value: '[Your Background / Field]',
        detail: '[Your Qualification]',
        period: '[20XX – 20XX]',
      },
    },
  },
  projects: {
    title: 'Projects',
    thumbnail: 'Thumbnail',
    placeholderTitle: 'Project title',
    carousel: {
      label: 'Projects showcase',
      previous: 'Previous project',
      next: 'Next project',
      goTo: 'Go to project',
      viewProject: 'View project',
    },
    details: {
      description: 'About the project',
      role: 'My role',
      tech: 'Technologies',
      popularTags: 'Popular user-defined tags for this product:',
      overview: 'Overview',
      period: 'Period',
    },
    modal: {
      close: 'Close',
      gallery: 'Project images',
      image: 'Image',
      previous: 'Previous image',
      next: 'Next image',
      goTo: 'Go to image',
      hintMouse: 'Scroll to browse',
      hintTouch: 'Swipe to browse',
    },
  },
  contact: {
    title: 'Find me',
    intro: 'Questions, ideas or a project in mind? I’m happy to hear from you – the quickest way to reach me is by email.',
    channels: { email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
  },
  footer: {
    backToTop: 'Back to top',
    imprint: 'Legal notice',
    privacy: 'Privacy policy',
  },
  legal: {
    backToPortfolio: 'Back to portfolio',
    lastUpdated: 'Last updated',
  },
}

export type Translation = typeof en

const de: Translation = {
  meta: {
    title: 'Daniel Dang – Portfolio',
    description: 'Portfolio von Daniel Dang – Projekte aus Softwareentwicklung, Webentwicklung, Design und Medien.',
  },
  nav: {
    home: 'Start',
    about: 'Über mich',
    projects: 'Projekte',
    contact: 'Kontakt',
  },
  a11y: {
    mainNav: 'Hauptnavigation',
    sectionNav: 'Abschnitte',
    languageSwitch: 'Deutsch',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    homeLink: 'Daniel Dang – Startseite',
    skipToContent: 'Zum Inhalt springen',
    scrollToAbout: 'Zu „Über mich“ scrollen',
  },
  hero: {
    tagline: 'Alles rund um **Software, Web, Design & Medien**.',
    primaryCta: 'Projekte ansehen',
    secondaryCta: 'Finde mich',
    portrait: 'Porträt',
  },
  about: {
    title: 'Über mich',
    lead: 'Ich bin Daniel Dang – Entwickler, Designer und Medienmacher in einem.',
    paragraphs: [
      'Nach meiner Ausbildung im Bereich **[Dein Fachbereich]** studiere ich jetzt **[Dein Studiengang]** in [Deine Stadt] – dazu kommen Gestaltung, Bild, Ton und Storytelling.',
      'Jeder Schritt eines Projekts prägt das Endergebnis. Deshalb achte ich genauso darauf, wie etwas aussieht und sich anfühlt, wie darauf, dass es funktioniert. Schau dir meine [Projekte](#projects) an oder [nimm Kontakt auf](#contact).',
    ],
    skillsTitle: 'Technische Skills',
    facts: {
      studying: {
        label: 'Studium',
        value: '[Dein Studiengang / Fachbereich]',
        detail: '[Deine Hochschule / Institution]',
        period: '[20XX – 20XX]',
      },
      // \u00ad = soft hyphen: lets the long word break cleanly in narrow cards
      background: {
        label: 'Hintergrund',
        value: '[Dein Fachbereich]',
        detail: '[Deine Qualifikation]',
        period: '[20XX – 20XX]',
      },
    },
  },
  projects: {
    title: 'Projekte',
    thumbnail: 'Vorschaubild',
    placeholderTitle: 'Projekttitel',
    carousel: {
      label: 'Projekt-Übersicht',
      previous: 'Vorheriges Projekt',
      next: 'Nächstes Projekt',
      goTo: 'Gehe zu Projekt',
      viewProject: 'Projekt ansehen',
    },
    details: {
      description: 'Über das Projekt',
      role: 'Meine Rolle',
      tech: 'Technologien',
      popularTags: 'Beliebte Tags für dieses Projekt:',
      overview: 'Übersicht',
      period: 'Zeitraum',
    },
    modal: {
      close: 'Schließen',
      gallery: 'Projektbilder',
      image: 'Bild',
      previous: 'Vorheriges Bild',
      next: 'Nächstes Bild',
      goTo: 'Gehe zu Bild',
      hintMouse: 'Scrollen zum Blättern',
      hintTouch: 'Wischen zum Blättern',
    },
  },
  contact: {
    title: 'Finde mich',
    intro: 'Fragen, Ideen oder ein Projekt im Kopf? Ich freue mich über deine Nachricht – am schnellsten erreichst du mich per E-Mail.',
    channels: { email: 'E-Mail', github: 'GitHub', linkedin: 'LinkedIn' },
  },
  footer: {
    backToTop: 'Nach oben',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },
  legal: {
    backToPortfolio: 'Zurück zum Portfolio',
    lastUpdated: 'Stand',
  },
}

export const translations: Record<Language, Translation> = { en, de }

/**
 * Collects one text from the translations in every language, e.g.
 * `localized((t) => t.hero.primaryCta)` → `{ en: 'View projects', de: 'Projekte ansehen' }`.
 * Needed by LangLabel / LangStack, which render all languages at once.
 */
export function localized(pick: (t: Translation) => string): Localized {
  return { en: pick(en), de: pick(de) }
}
