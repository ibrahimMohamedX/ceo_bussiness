import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * The site was previously served from archai-website-navy.vercel.app. That host
 * is still live and still answers, which splits the site across two addresses.
 * Every request arriving on the legacy host is permanently redirected to the
 * production host so there is exactly one canonical address.
 */
const LEGACY_HOST = "archai-website-navy.vercel.app";
const PRODUCTION_ORIGIN = "https://archaisolutions.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["firebase-admin", "jose", "jwks-rsa"],

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${PRODUCTION_ORIGIN}/:path*`,
        permanent: true,
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
