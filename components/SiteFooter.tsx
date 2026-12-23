'use client'

import { useTranslations } from 'next-intl'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

import {
  contactHref,
  getCompanyEmail,
  getCompanyPhoneDigits,
  getCompanyPhoneDisplay,
} from '@/src/lib/project-cta'
import { cloudinaryUrl } from '@/src/lib/cloudinary/url'
import type { PublicSiteSettings } from '@/src/lib/public/settings'
import { FALLBACK_LOGO } from '@/components/Brand'

export function SiteFooter({
  locale,
  siteSettings,
}: {
  locale: string
  siteSettings: PublicSiteSettings | null
}) {
  const t = useTranslations()
  const year = new Date().getFullYear()
  const address =
    siteSettings?.address?.[locale === 'ar' ? 'ar' : 'en']?.trim() ||
    t('Footer.columns.contact.location')

  // Same logo the header uses: the admin-uploaded mark, with the bundled copy
  // as the fallback. The old footer rendered it through FooterBrandLogo and the
  // redesign dropped it; this puts it back.
  const logoUrl =
    cloudinaryUrl(
      siteSettings?.brandLogoPublicId,
      siteSettings?.brandLogoResourceType ?? 'image',
    ) || FALLBACK_LOGO

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoUrl} alt="" className="brand-logo footer-brand-logo site-footer-logo" />
          <p className="site-footer-wordmark">Archai Solutions</p>
          <p className="site-footer-line">{t('Home2.footer.line')}</p>
        </div>

        <nav className="site-footer-col" aria-label={t('Home2.footer.siteHeading')}>
          <h2>{t('Home2.footer.siteHeading')}</h2>
          <a href={`/${locale}/portfolio`}>{t('Home2.nav.work')}</a>
          <a href={`/${locale}/services`}>{t('Home2.nav.services')}</a>
          <a href={`/${locale}/about`}>{t('Home2.nav.about')}</a>
          <a href={`/${locale}/blog`}>{t('Home2.footer.notes')}</a>
        </nav>

        <div className="site-footer-col">
          <h2>{t('Home2.footer.contactHeading')}</h2>
          <a href={`tel:+${getCompanyPhoneDigits(siteSettings)}`} className="site-footer-contact">
            <Phone size={15} aria-hidden="true" />
            {getCompanyPhoneDisplay(siteSettings)}
          </a>
          <a href={`mailto:${getCompanyEmail(siteSettings)}`} className="site-footer-contact">
            <Mail size={15} aria-hidden="true" />
            {getCompanyEmail(siteSettings)}
          </a>
          <span className="site-footer-contact">
            <MapPin size={15} aria-hidden="true" />
            {address}
          </span>
          <a className="site-footer-cta" href={contactHref(locale)}>
            {t('Home2.nav.cta')} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p suppressHydrationWarning>© {year} Archai Solutions</p>
        <div>
          <a href={`/${locale}/privacy`}>{t('Footer.bottomBar.privacy')}</a>
          <a href={`/${locale}/terms`}>{t('Footer.bottomBar.terms')}</a>
        </div>
      </div>
    </footer>
  )
}
