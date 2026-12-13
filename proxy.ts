import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

export default createMiddleware(routing)

export const config = {
  // Skip API routes, Next internals, metadata routes (robots, sitemap, OG images) and any file with an extension.
  matcher: ["/((?!api|_next|_vercel|robots.txt|sitemap.xml|.*opengraph-image|.*\\..*).*)"],
}
