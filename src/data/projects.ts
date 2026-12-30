import claudeCodeIcon from '../assets/icons/claude-code.svg'
import cursorIcon from '../assets/icons/cursor.svg'
import dockerIcon from '../assets/icons/docker.svg'
import gitIcon from '../assets/icons/git.svg'
import githubIcon from '../assets/icons/github.svg'
import javaIcon from '../assets/icons/java.svg'
import pythonIcon from '../assets/icons/python.svg'
import reactIcon from '../assets/icons/react.svg'
import typescriptIcon from '../assets/icons/typescript.svg'
import spherexSpectrum from '../assets/projects/spherex-spectrum.jpg'
import spherexViewer from '../assets/projects/spherex-viewer.png'
import type { Localized } from '../i18n/translations.ts'

export type ProjectLink = {
  label: Localized
  display: string
  href: string
}

export type ProjectTech = {
  name: string
  icon: string
}

export type ProjectImage = {
  src: string
  alt: Localized
}

export type Project = {
  id: string
  year: string
  title: Localized
  description: Localized
  role: Localized
  takeaway: Localized
  links?: ProjectLink[]
  tech: ProjectTech[]
  images?: ProjectImage[]
  /** Number of placeholder frames to show when `images` is empty/omitted (for sample projects). */
  placeholderCount?: number
}

export const projects: Project[] = [
  {
    id: 'planet-x-spherex',
    year: '2026',
    title: {
      en: 'Planet X & SPHEREx',
      de: 'Planet X & SPHEREx',
    },
    description: {
      en: 'A **web tool** for NASA Space Apps Challenge 2026 that turns SPHEREx sky images into an animated sequence to spot moving objects and variable stars.',
      de: 'Ein **Web-Tool** für die NASA Space Apps Challenge 2026, das SPHEREx-Himmelsaufnahmen in eine animierte Sequenz verwandelt, um bewegte Objekte und veränderliche Sterne sichtbar zu machen.',
    },
    role: {
      en: 'It is built using a Python/FastAPI backend with a PostgreSQL cache in Docker to fetch NASA sky images and to display on an Angular frontend. In our 4-man team, I developed the frontend. Building the interactive viewer, coordinate search, and time/wavelength controls.',
      de: 'Es nutzt ein Python/FastAPI-Backend mit einem PostgreSQL-Cache in Docker, um NASA-Himmelsbilder abzurufen und in einem Angular-Frontend darzustellen. In unserem 4er-Team habe ich das Frontend entwickelt – inklusive interaktivem Viewer, Koordinatensuche sowie Zeit- und Wellenlängensteuerung.',
    },
    takeaway: {
      en: 'With only about 1.5 days for the event, things like **teamwork**, **pre-planning** and spontaneous **problem solving** felt especially important. One instance was the sudden outage of NASA servers, which we hotfixed with a built-in cache and sample image data to keep it going. Learning more about **Git** and **GitHub** also felt much more rewarding due to its significance for our team and workflow.',
      de: 'Bei nur rund 1,5 Tagen für das Event waren **Teamwork**, **Vorplanung** und spontanes **Problemlösen** besonders wichtig. Ein Beispiel war der plötzliche Ausfall der NASA-Server, den wir mit einem eingebauten Cache und Beispielbildern kurzfristig abgefangen haben. Auch **Git** und **GitHub** noch besser zu lernen, fühlte sich durch die direkte Bedeutung für Team und Workflow umso lohnender an.',
    },
    links: [
      {
        label: { en: 'Repository:', de: 'Repository:' },
        display: 'github.com/ngydc/sac-challenger5',
        href: 'https://github.com/ngydc/sac-challenger5',
      },
    ],
    tech: [
      { name: 'Docker', icon: dockerIcon },
      { name: 'Git', icon: gitIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'Claude Code', icon: claudeCodeIcon },
    ],
    images: [
      {
        src: spherexViewer,
        alt: {
          en: "Planet X & SPHEREx blink viewer showing Barnard's Star",
          de: 'Planet X & SPHEREx Blink-Viewer mit Barnards Pfeilstern',
        },
      },
      {
        src: spherexSpectrum,
        alt: {
          en: 'SPHEREx multi-detector difference map and pixel spectrum',
          de: 'SPHEREx Multi-Detektor-Differenzkarte und Pixelspektrum',
        },
      },
    ],
  },
  {
    id: 'sample-project-2',
    year: '2026',
    title: {
      en: 'Sample Project 2',
      de: 'Beispielprojekt 2',
    },
    description: {
      en: 'A placeholder entry for a **web application** project. Replace this copy with a concise summary of what the project does and why it exists.',
      de: 'Ein Platzhalter für ein **Webanwendungs**-Projekt. Ersetze diesen Text durch eine kurze Beschreibung, was das Projekt macht und wofür es gedacht ist.',
    },
    role: {
      en: 'Describe the architecture and your personal contribution here — for example frontend development, UI/UX decisions, and deployment setup.',
      de: 'Beschreibe hier die Architektur und deinen persönlichen Beitrag – etwa Frontend-Entwicklung, UI/UX-Entscheidungen und Deployment.',
    },
    takeaway: {
      en: 'Share what you learned, any **challenges** you ran into, and how you solved them. Add a live link or repository below once ready.',
      de: 'Teile hier, was du gelernt hast, welche **Herausforderungen** auftraten und wie du sie gelöst hast. Links zum Live-Projekt oder Repository kannst du unten ergänzen.',
    },
    tech: [
      { name: 'React', icon: reactIcon },
      { name: 'TypeScript', icon: typescriptIcon },
      { name: 'GitHub', icon: githubIcon },
    ],
    placeholderCount: 1,
  },
  {
    id: 'sample-project-3',
    year: '2025',
    title: {
      en: 'Sample Project 3',
      de: 'Beispielprojekt 3',
    },
    description: {
      en: 'A placeholder entry for a **software or automation** project. Swap in your real project overview, goals, and key features.',
      de: 'Ein Platzhalter für ein **Software- oder Automatisierungs**-Projekt. Ersetze ihn durch deine echte Projektübersicht, Ziele und wichtigsten Features.',
    },
    role: {
      en: 'Outline the tools and stack involved alongside the parts you designed, implemented, or integrated.',
      de: 'Skizziere hier die genutzten Tools und den Stack sowie die Teile, die du entworfen, umgesetzt oder integriert hast.',
    },
    takeaway: {
      en: 'Summarize the **impact** of the project and what stuck with you most while building it.',
      de: 'Fasse hier die **Wirkung** des Projekts zusammen und was dir beim Bauen am meisten in Erinnerung geblieben ist.',
    },
    tech: [
      { name: 'Python', icon: pythonIcon },
      { name: 'Java', icon: javaIcon },
      { name: 'Cursor', icon: cursorIcon },
    ],
    placeholderCount: 1,
  },
]
