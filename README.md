# Valentín F. Carlomagno: portfolio

Personal portfolio of Valentín Fernández Carlomagno, UI/UX Engineer at diagnoVET.
Live at **https://fdez-carlomagno.vercel.app** (English on `/`, Spanish on `/es`).

This site used to be the home of Carlomagno Web Services, my freelance studio (2024 to 2026).
The studio no longer takes client work, and the site is now my personal portfolio.

## The idea

The hero is the **Piedra Movediza**: the granite boulder that balanced on the edge of a hill in
Tandil, my city, and rocked with the wind. Here it rocks with your cursor (or a tap on phones).
It is a reminder of what I care about in interfaces: small details move big things.

Everything in the scene is procedural: the stone, its granite texture and the hill are generated
in code, so there are no 3D models or textures to download.

## Stack

- **Next.js 16** (App Router, static generation) and **React 19**
- **next-intl** for routing (`/` English, `/es` Spanish). Copy lives in `lib/content.ts`.
- **GSAP 3** (ScrollTrigger, SplitText, `@gsap/react`) with **Lenis** smooth scroll on one shared ticker
- **React Three Fiber** + **drei** + **three.js** for the hero scene
- **Tailwind CSS 4**, fonts *Anybody* (variable width axis) and *Geist*
- Vercel Analytics and Speed Insights

## Structure

```
app/[locale]/        layout (metadata, JSON-LD), page, Open Graph image
app/robots.ts        robots.txt
app/sitemap.ts       sitemap.xml with hreflang alternates
components/sections  Hero, About, Now (diagnoVET), Journey, Work, Practice, Studio, Contact
components/motion    GSAP pieces: scroll text, pinned track, timeline, project list, magnetic link
components/three     The stone scene and its scroll/pointer choreography
lib/content.ts       All copy, in English and Spanish
lib/seo.ts           ProfilePage + Person structured data
```

## Develop

```bash
npm install
npm run dev
```
