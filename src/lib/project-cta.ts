export const DEFAULT_PROJECT_CTA_URL = "https://landing-ideas.web.app/";

/**
 * Company contact details.
 *
 * The public phone shown on the site must be the company line, never the
 * personal job-application number. Settings can override the phone, but a
 * legacy value equal to the personal number is ignored so the site cannot
 * regress to publishing it.
 */
export const COMPANY_PHONE_DIGITS = "201036828698";
export const COMPANY_PHONE_DISPLAY = "+20 103 682 8698";
export const COMPANY_EMAIL = "archai.solution@gmail.com";

const LEGACY_PERSONAL_PHONE = "201555686164";

export const DEFAULT_WHATSAPP_MESSAGE_AR =
  "مرحباً بكم، أرغب في التواصل مع فريق Archai Solutions.";
export const DEFAULT_WHATSAPP_MESSAGE_EN =
  "Hello, I'd like to get in touch with the Archai Solutions team.";

type CTASettings = {
  projectCtaUrl?: string | null;
  whatsappNumber?: string | null;
  whatsappMessageAr?: string | null;
  whatsappMessageEn?: string | null;
  contactPhone?: string | null;
  contactEmail?: string | null;
};

/** Locale-aware path of the contact page (the site's single conversion point). */
export function contactHref(locale: string): string {
  return `/${locale === "ar" ? "ar" : "en"}/contact`;
}

/**
 * Where "Start your project" goes: the contact page, unless the owner has
 * deliberately configured another destination in Settings. The old
 * landing-ideas prototype is treated as "not configured" so no CTA can send a
 * client off-site again.
 */
export function getProjectCtaUrl(
  settings: CTASettings | null | undefined,
  locale = "en",
): string {
  const configured = settings?.projectCtaUrl?.trim();
  if (configured && configured !== DEFAULT_PROJECT_CTA_URL) return configured;
  return contactHref(locale);
}

/** Digits only, company line. Ignores the legacy personal number. */
export function getCompanyPhoneDigits(
  settings: CTASettings | null | undefined,
): string {
  const digits = (settings?.contactPhone ?? "").replace(/[^\d]/g, "");
  if (!digits || digits === LEGACY_PERSONAL_PHONE) return COMPANY_PHONE_DIGITS;
  return digits;
}

/** Human-readable phone, e.g. "+20 103 682 8698". */
export function getCompanyPhoneDisplay(
  settings: CTASettings | null | undefined,
): string {
  const digits = getCompanyPhoneDigits(settings);
  if (digits === COMPANY_PHONE_DIGITS) return COMPANY_PHONE_DISPLAY;
  return `+${digits}`;
}

export function getCompanyEmail(
  settings: CTASettings | null | undefined,
): string {
  return settings?.contactEmail?.trim() || COMPANY_EMAIL;
}

function tidy(message: string): string {
  return message.trim().replace(/[.\s]+$/, "");
}

export function getEngineersWhatsAppUrl(
  settings: CTASettings | null | undefined,
): string {
  const number = getCompanyPhoneDigits(settings);

  const arabicMessage = tidy(
    settings?.whatsappMessageAr?.trim() || DEFAULT_WHATSAPP_MESSAGE_AR,
  );
  const englishMessage = tidy(
    settings?.whatsappMessageEn?.trim() || DEFAULT_WHATSAPP_MESSAGE_EN,
  );

  const message = `${arabicMessage}.\n\n${englishMessage}.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
