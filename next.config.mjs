import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./i18n/request.ts")

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The old freelance contact form no longer exists.
      { source: "/contactForm", destination: "/#contact", permanent: true },
      { source: "/es/contactForm", destination: "/es#contact", permanent: true },
      // The portfolio lives on fdez-carlomagno.vercel.app; the old freelance domain sends everyone there.
      {
        source: "/:path*",
        has: [{ type: "host", value: "carlomagnowebservices.vercel.app" }],
        destination: "https://fdez-carlomagno.vercel.app/:path*",
        permanent: true,
      },
    ]
  },
}

export default withNextIntl(nextConfig)
