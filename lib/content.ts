import type { Locale } from "@/i18n/routing"

/**
 * Every claim here comes from the CV (Dec 2026) and the LinkedIn copy.
 * Do not add roles, clients or numbers that are not in those sources.
 */

export const site = {
  url: "https://fdez-carlomagno.vercel.app",
  name: "Valentín F. Carlomagno",
  fullName: "Valentín Fernández Carlomagno",
  email: "valentinfcarlomagno@gmail.com",
  linkedin: "https://www.linkedin.com/in/valentin-f-carlomagno-10683b338/",
  github: "https://github.com/FdezCarlomagno",
  diagnovet: "https://diagnovet.ai",
  photo: "/valentin-carlomagno.jpg",
  timeZone: "America/Argentina/Buenos_Aires",
} as const

export type Project = {
  name: string
  summary: string
  detail: string
  stack: string[]
  links: { label: string; href: string }[]
  /** Screenshots in /public/work, 1600x1000 */
  images?: string[]
}

export type RockNote = {
  button: string
  title: string
  body: string
  hintPointer: string
  hintTouch: string
  close: string
}

export type Chapter = {
  title: string
  body: string
  visual: "system" | "billing" | "voice" | "templates" | "launch"
}

export type Milestone = { when: string; title: string; body: string }

export type Content = {
  meta: { title: string; description: string; ogAlt: string }
  nav: { work: string; journey: string; contact: string; switchTo: string; switchLabel: string; skip: string }
  hero: {
    role: string
    line: string
    location: string
    localTime: string
    rockNote: RockNote
    scroll: string
  }
  loader: { label: string; stages: [string, string, string] }
  intro: { heading: string; statement: string; aside: string; photoAlt: string }
  now: { heading: string; lede: string; prsLabel: string; chapters: Chapter[] }
  journey: { heading: string; milestones: Milestone[] }
  work: {
    heading: string
    lede: string
    open: string
    close: string
    shot: string
    view: string
    viewerClose: string
    prev: string
    next: string
    projects: Project[]
  }
  practice: {
    heading: string
    principles: { title: string; body: string }[]
    aiTitle: string
    aiBody: string
    dailyLabel: string
    daily: string[]
    alsoLabel: string
    also: string[]
    languages: string
  }
  studio: { heading: string; years: string; body: string; status: string; sites: { label: string; href: string }[] }
  contact: { heading: string; body: string; email: string; cv: string; cvHref: string; credit: string }
}

const projectImages = {
  yendo: ["/work/yendo-1.webp", "/work/yendo-2.webp", "/work/yendo-3.webp"],
  analia: ["/work/analia-1.webp", "/work/analia-2.webp"],
  zumba: ["/work/zumba-1.webp", "/work/zumba-2.webp", "/work/zumba-3.webp"],
  countries: ["/work/countries-1.webp", "/work/countries-2.webp"],
}

const projectLinks = {
  yendo: [
    { label: "Live site", href: "https://yendotandil.vercel.app/" },
    { label: "Code", href: "https://github.com/FdezCarlomagno/YendoTandil" },
  ],
  analia: [
    { label: "Live site", href: "https://anicarlomagno.vercel.app" },
    { label: "Code", href: "https://github.com/FdezCarlomagno/anicarlomagno" },
  ],
  zumba: [
    { label: "Code", href: "https://github.com/FdezCarlomagno/Zumba-MEU" },
    { label: "Events API", href: "https://github.com/FdezCarlomagno/Zumba-meu-events-microservice" },
  ],
  scooters: [{ label: "Code", href: "https://github.com/FdezCarlomagno/tpe-microservicios" }],
  notes: [{ label: "Code", href: "https://github.com/FdezCarlomagno/Markdown-note-manager" }],
  countries: [{ label: "Live site", href: "https://countries-explorer-eta-six.vercel.app" }],
  games: [{ label: "Code", href: "https://github.com/FdezCarlomagno/seminario-android-2025" }],
}

const en: Content = {
  meta: {
    title: "Valentín F. Carlomagno · UI/UX Engineer",
    description:
      "Portfolio of Valentín Fernández Carlomagno, UI/UX Engineer at diagnoVET from Tandil, Argentina. Product interfaces in React and TypeScript, and the Python backend behind them.",
    ogAlt: "Valentín F. Carlomagno, UI/UX Engineer",
  },
  nav: {
    work: "Work",
    journey: "Journey",
    contact: "Contact",
    switchTo: "ES",
    switchLabel: "Ver el sitio en español",
    skip: "Skip to content",
  },
  hero: {
    role: "UI/UX Engineer",
    line: "I design and build product interfaces for complex workflows. Right now: AI-assisted diagnostics for veterinarians at diagnoVET.",
    location: "Tandil, Argentina",
    localTime: "local time",
    rockNote: {
      button: "What's this rock?",
      title: "La Piedra Movediza, Tandil",
      body: "I'm from Tandil, Argentina. For centuries this boulder rocked on the edge of a hill without falling, until 1912. A replica stands there today. It's a fitting image for my work: complex systems that still feel balanced and easy to use.",
      hintPointer: "Move the cursor to push it. The grass moves out of your way.",
      hintTouch: "Swipe across the screen to push it, or tap.",
      close: "Close",
    },
    scroll: "Scroll to read more",
  },
  loader: {
    label: "Loading Valentín F. Carlomagno's portfolio",
    stages: ["Carving the granite", "Growing the grass", "Balancing the stone"],
  },
  intro: {
    heading: "About",
    statement:
      "I'm Valentín Fernández Carlomagno. I build interfaces for workflows where a mistake costs something, and I write the backend behind them when the feature needs it. I care about the small details that decide whether a screen feels obvious or confusing.",
    aside:
      "I come from UX as much as from code: Figma, Nielsen's heuristics and a lot of iterating with the people who use what I build.",
    photoAlt: "Portrait of Valentín Fernández Carlomagno, UI/UX Engineer",
  },
  now: {
    heading: "Now at diagnoVET",
    lede: "diagnoVET is an AI-assisted platform that veterinarians use to analyze imaging studies and write reports. I joined in March 2026 as UI/UX Engineer.",
    prsLabel: "merged pull requests",
    chapters: [
      {
        title: "A new interface",
        body: "I led the complete redesign of the platform, from an unpolished interface to one that meets today's design standards. I created the design system and the micro-interactions.",
        visual: "system",
      },
      {
        title: "Billing, end to end",
        body: "I integrated Stripe end to end: monthly invoicing, discount coupons, payment tracking and the admin tools around them.",
        visual: "billing",
      },
      {
        title: "Voice notes",
        body: "Vets record or type quick notes on their phone right after a study. Those notes feed the report the AI writes.",
        visual: "voice",
      },
      {
        title: "Each clinic's own report",
        body: "Every clinic keeps its own report format. The template is imported with AI from the PDF reports the clinic already uses.",
        visual: "templates",
      },
      {
        title: "Launch in Portuguese",
        body: "I launched the product in Portuguese and set up product analytics so the team can see how it is used.",
        visual: "launch",
      },
    ],
  },
  journey: {
    heading: "How I got here",
    milestones: [
      {
        when: "2023",
        title: "TUDAI at UNICEN",
        body: "University Technician in Software Application Development, 2023 to 2026.",
      },
      {
        when: "2024",
        title: "Carlomagno Web Services",
        body: "I started building websites, brand identity and SEO for small businesses and independent professionals.",
      },
      {
        when: "Dec 2025",
        title: "Invisible Technologies",
        body: "Jr. Software Engineer Specialist, freelance and remote, until November 2026. Software engineering on AI training data in a distributed, asynchronous team.",
      },
      {
        when: "Mar 2026",
        title: "diagnoVET",
        body: "UI/UX Engineer on an AI-assisted veterinary diagnostics platform. Still here.",
      },
    ],
  },
  work: {
    heading: "Selected work",
    lede: "Side projects and university work. Open any of them for the details.",
    open: "Show details",
    close: "Hide details",
    shot: "Screenshot",
    view: "View larger",
    viewerClose: "Close",
    prev: "Previous",
    next: "Next",
    projects: [
      {
        name: "Yendo!",
        summary: "Landing page for a custom travel agency in Tandil",
        detail:
          "Site for Yendo!, a travel agency that builds custom trips from Tandil: a hero A/B test (drawn route vs. globe), a six-step quote wizard that opens WhatsApp with the message ready, and PostHog product analytics. Live in production.",
        stack: ["Astro", "Tailwind CSS", "TypeScript", "GSAP", "PostHog"],
        links: projectLinks.yendo,
        images: projectImages.yendo,
      },
      {
        name: "Analía Carlomagno",
        summary: "Landing page and online gallery for a visual artist",
        detail:
          "Landing page for the visual artist Analía Carlomagno: a gallery of the work, agendas and original objects. Live in production.",
        stack: ["React", "CSS"],
        links: projectLinks.analia,
        images: projectImages.analia,
      },
      {
        name: "Zumba MEU",
        summary: "Website and event listings for a fitness studio",
        detail: "Landing page and agenda backed by my own events API, with JWT auth and Zod validation.",
        stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
        links: projectLinks.zumba,
        images: projectImages.zumba,
      },
      {
        name: "Scooter-sharing platform",
        summary: "Microservices behind an API gateway",
        detail: "Users, accounts, scooters, stations and trips as separate services, with Resilience4j circuit breakers, fallbacks and health checks.",
        stack: ["Java", "Spring Boot", "Docker"],
        links: projectLinks.scooters,
      },
      {
        name: "Markdown Note Manager",
        summary: "Full-stack notes app",
        detail: "Authentication with email verification, a live markdown preview and export to PDF or HTML.",
        stack: ["React", "TypeScript", "Node.js", "MySQL"],
        links: projectLinks.notes,
      },
      {
        name: "Country Explorer",
        summary: "Country data with favorites and charts",
        detail: "Browse countries, save favorites and compare data in interactive charts.",
        stack: ["Angular"],
        links: projectLinks.countries,
        images: projectImages.countries,
      },
      {
        name: "Video Game Catalog",
        summary: "Android app over the RAWG API",
        detail: "MVVM with search, platform and genre filters, sorting and infinite scroll.",
        stack: ["Kotlin", "Jetpack Compose"],
        links: projectLinks.games,
      },
    ],
  },
  practice: {
    heading: "How I work",
    principles: [
      {
        title: "Detail first",
        body: "States, spacing and errors count as much as the main flow.",
      },
      {
        title: "Product thinking",
        body: "I start from what the user needs to get done.",
      },
      {
        title: "From idea to production",
        body: "From the first sketch to the merged PR, front and back.",
      },
    ],
    aiTitle: "AI-assisted development",
    aiBody:
      "Claude Code every day, with my own skills and MCP servers.",
    dailyLabel: "Every day",
    daily: ["TypeScript", "React", "Tailwind CSS", "Python", "FastAPI", "Firebase", "Stripe", "PostHog", "Figma"],
    alsoLabel: "Also",
    also: ["Next.js", "Node.js", "Java", "Spring Boot", "PostgreSQL", "Google Cloud", "Playwright", "Angular", "Kotlin"],
    languages: "Spanish, native|English, C1 (Cambridge FCE)",
  },
  studio: {
    heading: "Carlomagno Web Services",
    years: "2024 to 2026",
    body: "My freelance studio: websites, brand identity, social content and SEO for small businesses, including a travel agency and a visual artist.",
    status: "The studio no longer takes new client work. This site used to be its home and is now my personal portfolio.",
    sites: [
      { label: "Analía Carlomagno", href: "https://anicarlomagno.vercel.app" },
      { label: "Yendo! travel agency", href: "https://yendotandil.vercel.app" },
    ],
  },
  contact: {
    heading: "Let's talk",
    body: "Write to me about product, interfaces, or something you're building.",
    email: "Email me",
    cv: "Download CV (PDF)",
    cvHref: "/cv/Valentin_Carlomagno_CV_EN.pdf",
    credit: "Designed and built by Valentín in Tandil.",
  },
}

const es: Content = {
  meta: {
    title: "Valentín F. Carlomagno · UI/UX Engineer",
    description:
      "Portafolio de Valentín Fernández Carlomagno, UI/UX Engineer en diagnoVET, de Tandil, Argentina. Interfaces de producto en React y TypeScript, y el backend en Python que las sostiene.",
    ogAlt: "Valentín F. Carlomagno, UI/UX Engineer",
  },
  nav: {
    work: "Proyectos",
    journey: "Trayectoria",
    contact: "Contacto",
    switchTo: "EN",
    switchLabel: "View the site in English",
    skip: "Ir al contenido",
  },
  hero: {
    role: "UI/UX Engineer",
    line: "Diseño y construyo interfaces de producto para flujos complejos. Hoy: diagnóstico asistido por IA para veterinarios en diagnoVET.",
    location: "Tandil, Argentina",
    localTime: "hora local",
    rockNote: {
      button: "¿Qué es esta piedra?",
      title: "La Piedra Movediza, Tandil",
      body: "Soy de Tandil. Durante siglos esta roca se meció sobre el borde del cerro sin caerse, hasta 1912. Hoy hay una réplica en el mismo lugar. Es una buena imagen de lo que hago: sistemas complejos que igual se sienten en equilibrio y fáciles de usar.",
      hintPointer: "Mové el cursor para empujarla. El pasto se aparta a tu paso.",
      hintTouch: "Deslizá el dedo por la pantalla para empujarla, o tocá.",
      close: "Cerrar",
    },
    scroll: "Bajá para seguir leyendo",
  },
  loader: {
    label: "Cargando el portafolio de Valentín F. Carlomagno",
    stages: ["Tallando el granito", "Haciendo crecer el pasto", "Equilibrando la piedra"],
  },
  intro: {
    heading: "Sobre mí",
    statement:
      "Soy Valentín Fernández Carlomagno. Construyo interfaces para flujos donde equivocarse cuesta, y escribo el backend que las sostiene cuando la funcionalidad lo pide. Me importan los detalles chicos que deciden si una pantalla se entiende sola o confunde.",
    aside:
      "Vengo tanto de la UX como del código: Figma, las heurísticas de Nielsen y mucha iteración con quienes usan lo que construyo.",
    photoAlt: "Retrato de Valentín Fernández Carlomagno, UI/UX Engineer",
  },
  now: {
    heading: "Hoy en diagnoVET",
    lede: "diagnoVET es una plataforma asistida por IA que los veterinarios usan para analizar estudios por imágenes y escribir informes. Entré en marzo de 2026 como UI/UX Engineer.",
    prsLabel: "pull requests mergeados",
    chapters: [
      {
        title: "Una interfaz nueva",
        body: "Lideré el rediseño completo de la plataforma, de una interfaz poco pulida a una que cumple los estándares de diseño actuales. Creé el sistema de diseño y las microinteracciones.",
        visual: "system",
      },
      {
        title: "Facturación de punta a punta",
        body: "Integré Stripe de punta a punta: facturación mensual, cupones de descuento, seguimiento de pagos y las herramientas de administración.",
        visual: "billing",
      },
      {
        title: "Notas de voz",
        body: "Los veterinarios graban o escriben notas rápidas desde el celular al terminar un estudio. Esas notas alimentan el informe que escribe la IA.",
        visual: "voice",
      },
      {
        title: "El informe de cada clínica",
        body: "Cada clínica mantiene su propio formato de informe. La plantilla se importa con IA desde los PDF que la clínica ya usa.",
        visual: "templates",
      },
      {
        title: "Lanzamiento en portugués",
        body: "Lancé el producto en portugués y configuré la analítica de producto para que el equipo vea cómo se usa.",
        visual: "launch",
      },
    ],
  },
  journey: {
    heading: "Cómo llegué hasta acá",
    milestones: [
      {
        when: "2023",
        title: "TUDAI en la UNICEN",
        body: "Tecnicatura Universitaria en Desarrollo de Aplicaciones Informáticas, 2023 a 2026.",
      },
      {
        when: "2024",
        title: "Carlomagno Web Services",
        body: "Empecé a hacer sitios web, identidad de marca y SEO para pequeños negocios y profesionales independientes.",
      },
      {
        when: "Dic 2025",
        title: "Invisible Technologies",
        body: "Jr. Software Engineer Specialist, freelance y remoto, hasta noviembre de 2026. Ingeniería de software sobre datos de entrenamiento de IA en un equipo distribuido y asincrónico.",
      },
      {
        when: "Mar 2026",
        title: "diagnoVET",
        body: "UI/UX Engineer en una plataforma de diagnóstico veterinario asistido por IA. Sigo ahí.",
      },
    ],
  },
  work: {
    heading: "Proyectos seleccionados",
    lede: "Proyectos propios y de la facultad. Abrí cualquiera para ver el detalle.",
    open: "Ver detalle",
    close: "Ocultar detalle",
    shot: "Captura",
    view: "Ver en grande",
    viewerClose: "Cerrar",
    prev: "Anterior",
    next: "Siguiente",
    projects: [
      {
        name: "Yendo!",
        summary: "Landing page para una agencia de viajes a medida en Tandil",
        detail:
          "Sitio para Yendo!, agencia que arma viajes a medida desde Tandil: hero con test A/B (ruta vs. globo), cotizador en seis pasos que abre WhatsApp con el mensaje armado y analítica de producto con PostHog. En producción.",
        stack: ["Astro", "Tailwind CSS", "TypeScript", "GSAP", "PostHog"],
        links: projectLinks.yendo.map((l) => ({
          ...l,
          label: l.label === "Live site" ? "Sitio" : "Código",
        })),
        images: projectImages.yendo,
      },
      {
        name: "Analía Carlomagno",
        summary: "Landing page y galería online para una artista plástica",
        detail:
          "Landing page para la artista plástica Analía Carlomagno: galería de obra, agendas y objetos de autor. En producción.",
        stack: ["React", "CSS"],
        links: projectLinks.analia.map((l) => ({ ...l, label: l.label === "Live site" ? "Sitio" : "Código" })),
        images: projectImages.analia,
      },
      {
        name: "Zumba MEU",
        summary: "Sitio y agenda de eventos para un estudio de fitness",
        detail: "Landing page y agenda sobre una API de eventos propia, con autenticación JWT y validación con Zod.",
        stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
        links: projectLinks.zumba.map((l) => ({ ...l, label: l.label === "Code" ? "Código" : "API de eventos" })),
        images: projectImages.zumba,
      },
      {
        name: "Plataforma de monopatines",
        summary: "Microservicios detrás de un API gateway",
        detail: "Usuarios, cuentas, monopatines, paradas y viajes como servicios separados, con circuit breakers de Resilience4j, fallbacks y health checks.",
        stack: ["Java", "Spring Boot", "Docker"],
        links: projectLinks.scooters.map((l) => ({ ...l, label: "Código" })),
      },
      {
        name: "Markdown Note Manager",
        summary: "Aplicación de notas full-stack",
        detail: "Autenticación con verificación por email, vista previa de markdown en vivo y exportación a PDF o HTML.",
        stack: ["React", "TypeScript", "Node.js", "MySQL"],
        links: projectLinks.notes.map((l) => ({ ...l, label: "Código" })),
      },
      {
        name: "Country Explorer",
        summary: "Datos de países con favoritos y gráficos",
        detail: "Explorar países, guardar favoritos y comparar datos en gráficos interactivos.",
        stack: ["Angular"],
        links: projectLinks.countries.map((l) => ({ ...l, label: "Sitio" })),
        images: projectImages.countries,
      },
      {
        name: "Catálogo de videojuegos",
        summary: "App Android sobre la API de RAWG",
        detail: "MVVM con búsqueda, filtros por plataforma y género, orden y scroll infinito.",
        stack: ["Kotlin", "Jetpack Compose"],
        links: projectLinks.games.map((l) => ({ ...l, label: "Código" })),
      },
    ],
  },
  practice: {
    heading: "Cómo trabajo",
    principles: [
      {
        title: "Primero el detalle",
        body: "Estados, espaciados y errores cuentan tanto como el flujo principal.",
      },
      {
        title: "Pensamiento de producto",
        body: "Arranco por lo que la persona necesita resolver.",
      },
      {
        title: "De la idea a producción",
        body: "Del primer boceto al PR mergeado, front y back.",
      },
    ],
    aiTitle: "Desarrollo asistido por IA",
    aiBody:
      "Claude Code todos los días, con mis propias skills y servidores MCP.",
    dailyLabel: "Todos los días",
    daily: ["TypeScript", "React", "Tailwind CSS", "Python", "FastAPI", "Firebase", "Stripe", "PostHog", "Figma"],
    alsoLabel: "También",
    also: ["Next.js", "Node.js", "Java", "Spring Boot", "PostgreSQL", "Google Cloud", "Playwright", "Angular", "Kotlin"],
    languages: "Español, nativo|Inglés, C1 (Cambridge FCE)",
  },
  studio: {
    heading: "Carlomagno Web Services",
    years: "2024 a 2026",
    body: "Mi estudio freelance: sitios web, identidad de marca, contenido para redes y SEO para pequeños negocios, entre ellos una agencia de viajes y una artista plástica.",
    status: "El estudio ya no toma clientes nuevos. Este sitio fue su casa y hoy es mi portafolio personal.",
    sites: [
      { label: "Analía Carlomagno", href: "https://anicarlomagno.vercel.app" },
      { label: "Yendo! agencia de viajes", href: "https://yendotandil.vercel.app" },
    ],
  },
  contact: {
    heading: "Hablemos",
    body: "Escribime sobre producto, interfaces o algo que estés construyendo.",
    email: "Escribime",
    cv: "Descargar CV (PDF)",
    cvHref: "/cv/Valentin_Carlomagno_CV_ES.pdf",
    credit: "Diseñado y construido por Valentín en Tandil.",
  },
}

const dictionaries: Record<Locale, Content> = { en, es }

export function getContent(locale: Locale): Content {
  return dictionaries[locale] ?? en
}
