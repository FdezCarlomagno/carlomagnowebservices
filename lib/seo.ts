import type { Locale } from "@/i18n/routing"
import { getContent, site } from "./content"

export const localePath = (locale: Locale) => (locale === "en" ? "/" : `/${locale}`)
export const absoluteUrl = (path: string) => new URL(path, site.url).toString()

/** ProfilePage + Person structured data, so Google ties every name variant to this page. */
export function personJsonLd(locale: Locale) {
  const c = getContent(locale)
  const url = absoluteUrl(localePath(locale))
  const personId = `${site.url}/#person`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: c.meta.title,
        description: c.meta.description,
        inLanguage: locale,
        dateModified: "2026-12-13",
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: [
          site.fullName,
          "Valentin Fernandez Carlomagno",
          "Valentín Carlomagno",
          "Valentin Carlomagno",
          "Valentin F. Carlomagno",
        ],
        givenName: "Valentín",
        familyName: "Fernández Carlomagno",
        jobTitle: "UI/UX Engineer",
        description: c.meta.description,
        url: site.url,
        image: absoluteUrl(site.photo),
        email: `mailto:${site.email}`,
        worksFor: { "@type": "Organization", name: "diagnoVET", url: site.diagnovet },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidad Nacional del Centro de la Provincia de Buenos Aires (UNICEN)",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tandil",
          addressRegion: "Buenos Aires",
          addressCountry: "AR",
        },
        knowsLanguage: ["es", "en"],
        knowsAbout: [
          "User interface design",
          "User experience design",
          "Front-end development",
          "React",
          "TypeScript",
          "Python",
          "FastAPI",
          "Design systems",
        ],
        sameAs: [site.linkedin, site.github],
      },
    ],
  }
}
