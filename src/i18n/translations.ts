import type { SectionId } from '../data/sections.ts'

export const languages = ['en', 'de'] as const
export type Language = (typeof languages)[number]

/** A text in every site language, e.g. `{ en: 'Projects', de: 'Projekte' }`. */
export type Localized = Record<Language, string>

export type TimelineEntry = {
  period: string
  text: string
}

export type TechStackRow = {
  category: string
  items: string
}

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
    tagline: 'Media student, software engineer',
    primaryCta: 'View projects',
    secondaryCta: 'Find me',
    portrait: 'Portrait',
  },
  about: {
    title: 'About me',
    paragraphs: [
      "I'm currently in my second semester of **Audiovisual Media (B.Eng.)** at HdM Stuttgart. Before that, I started my IT internship in 2022 right as the AI boom took off, and quickly got into **AI-assisted and agentic coding**, combining my thoughts and ideas with AI speed.",
      'As great as AI is, I still encourage learning **software engineering fundamentals**. They help you code with a clear goal, verify what AI generates, and get more out of it.',
      "In my free time, I'm into video games, reading, piano, Japan, TCGs, and collecting figurines.",
    ],
    skillsTitle: 'Technical Skills',
    timeline: {
      title: 'A brief timeline',
      items: [
        {
          period: '– 2021',
          text: '**Abitur** (German university entrance qualification) at Elisabeth-Selbert-Gymnasium.',
        },
        {
          period: '2022 – 2025',
          text: '**IT specialist in application development.** Internship at Heidler Strichcode GmbH in Wolfschlugen.',
        },
        {
          period: '2026 – now',
          text: '**Audiovisual media student** at Hochschule der Medien in Stuttgart.',
        },
      ] as [TimelineEntry, TimelineEntry, TimelineEntry],
    },
    stack: {
      title: 'Tech Stack',
      note: "Technologies and tools I've worked with the most",
      rows: [
        { category: 'Languages', items: 'Python, Java, HTML, CSS, JavaScript' },
        { category: 'DevOps & Tools', items: 'Git, GitHub, VS Code, Docker' },
        { category: 'AI Tools', items: 'Google Antigravity, Claude Code, GitHub Copilot, Cursor' },
      ] as [TechStackRow, TechStackRow, TechStackRow],
    },
  },
  projects: {
    title: 'Projects',
    previewPlaceholder: 'Project preview',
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
    tagline: 'Medienstudent, Softwareentwickler',
    primaryCta: 'Projekte ansehen',
    secondaryCta: 'Finde mich',
    portrait: 'Porträt',
  },
  about: {
    title: 'Über mich',
    paragraphs: [
      'Aktuell bin ich im zweiten Semester **Audiovisuelle Medien (B.Eng.)** an der HdM Stuttgart. Davor habe ich 2022 meine IT-Ausbildung gestartet – genau als der KI-Boom losging – und bin schnell ins **KI-gestützte und agentische Coding** eingestiegen, um meine Gedanken und Ideen mit dem Tempo von KI zu verbinden.',
      'So stark KI auch ist, lege ich trotzdem jedem ans Herz, die **Grundlagen der Softwareentwicklung** zu lernen. Sie helfen dir, mit einem klaren Ziel zu programmieren, KI-Ergebnisse richtig zu prüfen und am Ende einfach mehr daraus herauszuholen.',
      'In meiner Freizeit spiele ich gerne Videospiele und Klavier, lese und begeistere mich für Japan, TCGs und das Sammeln von Figuren.',
    ],
    skillsTitle: 'Technische Skills',
    timeline: {
      title: 'Kurzer Werdegang',
      items: [
        {
          period: '– 2021',
          text: '**Abitur** am Elisabeth-Selbert-Gymnasium.',
        },
        {
          period: '2022 – 2025',
          text: '**Fachinformatiker für Anwendungsentwicklung.** Ausbildung bei der Heidler Strichcode GmbH in Wolfschlugen.',
        },
        {
          period: '2026 – heute',
          text: '**Studium Audiovisuelle Medien** an der Hochschule der Medien in Stuttgart.',
        },
      ],
    },
    stack: {
      title: 'Tech Stack',
      note: 'Technologien und Tools, mit denen ich am meisten gearbeitet habe',
      rows: [
        { category: 'Sprachen', items: 'Python, Java, HTML, CSS, JavaScript' },
        { category: 'DevOps & Tools', items: 'Git, GitHub, VS Code, Docker' },
        { category: 'KI-Tools', items: 'Google Antigravity, Claude Code, GitHub Copilot, Cursor' },
      ],
    },
  },
  projects: {
    title: 'Projekte',
    previewPlaceholder: 'Projektvorschau',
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
