# Valentín F. Carlomagno: portfolio

Personal portfolio of Valentín Fernández Carlomagno, UI/UX Engineer at diagnoVET.
Live at **https://carlomagnowebservices.vercel.app** (English on `/`, Spanish on `/es`).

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

## SEO checklist (things to do outside the code)

The site already ships a full title and description with my name, canonical and hreflang tags,
`ProfilePage`/`Person` structured data with every variant of my name, `robots.txt`, `sitemap.xml`
and an Open Graph image. Search ranking also depends on a few things only I can do:

1. **Google Search Console**: add the property `https://carlomagnowebservices.vercel.app`, choose
   the *HTML tag* method and put the token in the Vercel environment variable
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then redeploy and verify. Submit `sitemap.xml` and
   request indexing for `/` and `/es`.
2. **LinkedIn**: add the portfolio URL in *Contact info* and as the first item in *Featured*.
3. **GitHub**: set the profile *Website* field to the portfolio and link it from the profile README.
4. Use the same URL and the same name ("Valentín F. Carlomagno") everywhere.
5. Keep the CV and LinkedIn in line with the site: Carlomagno Web Services is 2024 to 2026 and
   closed to new clients.

## Project skills

`.claude/skills` holds the agent skills used to build this site (official GSAP skills, Anthropic's
`frontend-design`, Vercel's `web-design-guidelines` and `find-skills`). `skills-lock.json` pins them.
