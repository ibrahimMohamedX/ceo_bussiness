import { getSiteSettings } from "@/src/lib/public/settings";
import { cloudinaryUrl } from "@/src/lib/cloudinary/url";
import { SITE_NAME, SITE_URL } from "@/src/lib/seo";

/* ------------------------------------------------------------------ */
/*  Sitewide JSON-LD (§7 of the SEO master plan).                      */
/*  Only facts that exist in the real site settings / brand assets are */
/*  emitted. No addresses, ratings, or claims are invented.            */
/* ------------------------------------------------------------------ */

function safeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function SeoJsonLd() {
  let settings = null;
  try {
    settings = await getSiteSettings();
  } catch {
    settings = null;
  }

  const socialLinks = Object.values(settings?.socialLinks ?? {}).filter(
    (url): url is string => Boolean(url && /^https?:\/\//.test(url)),
  );

  const logoUrl = settings?.brandLogoPublicId
    ? cloudinaryUrl(
        settings.brandLogoPublicId,
        settings.brandLogoResourceType ?? "image",
      )
    : undefined;

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: settings?.companyName || SITE_NAME,
    url: SITE_URL,
  };
  if (logoUrl) organization.logo = logoUrl;
  if (settings?.contactEmail) organization.email = settings.contactEmail;
  if (settings?.contactPhone)
    organization.contactPoint = {
      "@type": "ContactPoint",
      telephone: settings.contactPhone,
      ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
      contactType: "sales",
    };
  if (socialLinks.length > 0) organization.sameAs = socialLinks;

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: settings?.companyName || SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["en", "ar"],
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(graph) }}
    />
  );
}
