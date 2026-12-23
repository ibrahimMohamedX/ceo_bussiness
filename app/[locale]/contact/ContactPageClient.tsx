'use client'

import { useState, type FormEvent } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowUpRight, Check, Loader2, Mail, MapPin, Phone } from 'lucide-react'

import { Brand } from '@/components/Brand'
import { MobileMenu } from '@/components/MobileMenu'
import {
  getCompanyEmail,
  getCompanyPhoneDigits,
  getCompanyPhoneDisplay,
  getEngineersWhatsAppUrl,
  contactHref,
} from '@/src/lib/project-cta'
import { submitInquiry } from '@/src/lib/public/inquiry'
import type { PublicSiteSettings } from '@/src/lib/public/settings'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const SERVICES = ['software', 'embedded', 'ai', 'consulting', 'other'] as const
const BUDGETS = ['notSure', 'under25', '25to75', '75to200', 'over200'] as const

export default function ContactPageClient({
  locale,
  siteSettings,
  formEnabled = true,
}: {
  locale: string
  siteSettings: PublicSiteSettings | null
  formEnabled?: boolean
}) {
  const t = useTranslations()
  const home = `/${locale}`
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [firstName, setFirstName] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus('sending')
    setError(null)

    const name = String(data.get('name') ?? '').trim()
    setFirstName(name.split(' ')[0] ?? name)

    try {
      const result = await submitInquiry({
        name,
        company: String(data.get('company') ?? ''),
        email: String(data.get('email') ?? ''),
        phone: String(data.get('phone') ?? ''),
        service: String(data.get('service') ?? ''),
        budget: String(data.get('budget') ?? ''),
        message: String(data.get('message') ?? ''),
        website: String(data.get('website') ?? ''),
        locale: locale === 'ar' ? 'ar' : 'en',
        sourcePath: `/${locale}/contact`,
      })

      if (result.ok) {
        setStatus('sent')
        form.reset()
        return
      }

      setError(result.error ?? t('ContactPage.form.error'))
      setStatus('error')
    } catch (submitError) {
      // A rejected server action (missing credentials, network, cold start)
      // must never leave the button spinning forever.
      console.error('[contact] inquiry submit failed', submitError)
      setError(t('ContactPage.form.error'))
      setStatus('error')
    }
  }

  return (
    <main className="foundation-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <Brand locale={locale} home={home} siteSettings={siteSettings} />

        <div className="nav-links">
          <a href={`${home}#services`}>{t('Navbar.links.services')}</a>
          <a href={`${home}#projects`}>{t('Navbar.links.projects')}</a>
          <a href={`/${locale}/portfolio`}>{t('Footer.columns.resources.links.portfolio')}</a>
          <a href={`/${locale}/about`}>{t('Navbar.links.about')}</a>
          <a href={contactHref(locale)} aria-current="page">
            {t('Navbar.links.contact')}
          </a>
        </div>

        <div className="nav-controls">
          <div className="locale-switcher">
            <a
              href="/en/contact"
              className={`locale-link${locale === 'en' ? ' active' : ''}`}
              aria-label="English"
              data-locale="en"
            >
              EN
            </a>
            <span className="locale-divider">/</span>
            <a
              href="/ar/contact"
              className={`locale-link${locale === 'ar' ? ' active' : ''}`}
              aria-label="العربية"
              data-locale="ar"
            >
              AR
            </a>
          </div>
          <MobileMenu siteSettings={siteSettings} />
        </div>
      </nav>

      <section className="contact-page">
        <div className="contact-page-intro">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> {t('ContactPage.eyebrow')}
          </p>
          <h1>
            {t('ContactPage.title.line1')}
            <br />
            <em>{t('ContactPage.title.line2')}</em>
          </h1>
          <p className="contact-page-lead">{t('ContactPage.description')}</p>
        </div>

        <div className="contact-page-grid">
          <div className="contact-card">
            {!formEnabled ? (
              <div className="contact-disabled" role="status">
                <h2>{t('ContactPage.form.disabledTitle')}</h2>
                <p>{t('ContactPage.form.disabledBody')}</p>
                <a
                  className="button-primary contact-disabled-cta"
                  href={`mailto:${getCompanyEmail(siteSettings)}`}
                >
                  {getCompanyEmail(siteSettings)}
                </a>
                <a
                  className="button-secondary contact-disabled-cta"
                  href={getEngineersWhatsAppUrl(siteSettings)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('ContactCta.secondaryCta')} <ArrowUpRight size={16} />
                </a>
              </div>
            ) : status === 'sent' ? (
              <div className="contact-success" role="status" aria-live="polite">
                <span className="contact-success-icon" aria-hidden="true">
                  <Check size={22} />
                </span>
                <h2>{t('ContactPage.form.successTitle', { name: firstName })}</h2>
                <p>{t('ContactPage.form.success')}</p>
                <button
                  type="button"
                  className="button-secondary"
                  onClick={() => setStatus('idle')}
                >
                  {t('ContactPage.form.another')}
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <div className="contact-field-row">
                  <label className="contact-field">
                    <span>{t('ContactPage.form.name')}</span>
                    <input
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder={t('ContactPage.form.namePlaceholder')}
                      maxLength={200}
                    />
                  </label>
                  <label className="contact-field">
                    <span>{t('ContactPage.form.email')}</span>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={t('ContactPage.form.emailPlaceholder')}
                      maxLength={200}
                    />
                  </label>
                </div>

                <div className="contact-field-row">
                  <label className="contact-field">
                    <span>{t('ContactPage.form.phone')}</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={t('ContactPage.form.phonePlaceholder')}
                      maxLength={40}
                    />
                  </label>
                  <label className="contact-field">
                    <span>{t('ContactPage.form.company')}</span>
                    <input
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder={t('ContactPage.form.companyPlaceholder')}
                      maxLength={200}
                    />
                  </label>
                </div>

                <div className="contact-field-row">
                  <label className="contact-field">
                    <span>{t('ContactPage.form.service')}</span>
                    <select name="service" required defaultValue="">
                      <option value="" disabled>
                        {t('ContactPage.form.servicePlaceholder')}
                      </option>
                      {SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {t(`ContactPage.form.services.${service}`)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="contact-field">
                    <span>{t('ContactPage.form.budget')}</span>
                    <select name="budget" defaultValue="">
                      <option value="">{t('ContactPage.form.budgetPlaceholder')}</option>
                      {BUDGETS.map((budget) => (
                        <option key={budget} value={budget}>
                          {t(`ContactPage.form.budgets.${budget}`)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="contact-field">
                  <span>{t('ContactPage.form.message')}</span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    maxLength={4000}
                    placeholder={t('ContactPage.form.messagePlaceholder')}
                  />
                </label>

                {/* Honeypot: hidden from people, filled by bots. */}
                <div className="contact-honeypot" aria-hidden="true">
                  <label>
                    Website
                    <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {status === 'error' && (
                  <p className="contact-error" role="alert">
                    <strong>{t('ContactPage.form.errorTitle')}</strong> {error}
                  </p>
                )}

                <div className="contact-actions">
                  <button
                    type="submit"
                    className="button-primary"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="contact-spinner" />
                        {t('ContactPage.form.sending')}
                      </>
                    ) : (
                      <>
                        {t('ContactPage.form.submit')} <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>
                  <p className="contact-privacy-note">{t('ContactPage.form.privacy')}</p>
                </div>
              </form>
            )}
          </div>

          <aside className="contact-aside">
            <h2>{t('ContactPage.aside.title')}</h2>

            <a className="contact-aside-item" href={`tel:+${getCompanyPhoneDigits(siteSettings)}`}>
              <Phone size={18} aria-hidden="true" />
              <span>
                <small>{t('ContactPage.aside.phone')}</small>
                {getCompanyPhoneDisplay(siteSettings)}
              </span>
            </a>

            <a className="contact-aside-item" href={`mailto:${getCompanyEmail(siteSettings)}`}>
              <Mail size={18} aria-hidden="true" />
              <span>
                <small>{t('ContactPage.aside.email')}</small>
                {getCompanyEmail(siteSettings)}
              </span>
            </a>

            <p className="contact-aside-item">
              <MapPin size={18} aria-hidden="true" />
              <span>
                <small>{t('ContactPage.aside.address')}</small>
                {siteSettings?.address?.[locale === 'ar' ? 'ar' : 'en']?.trim() ||
                  t('Footer.columns.contact.location')}
              </span>
            </p>

            <a
              className="button-secondary contact-aside-cta"
              href={getEngineersWhatsAppUrl(siteSettings)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('ContactCta.secondaryCta')} <ArrowUpRight size={16} />
            </a>

            <p className="contact-aside-hours">
              <small>{t('ContactPage.aside.hours')}</small>
              {t('ContactPage.aside.hoursValue')}
            </p>
          </aside>
        </div>
      </section>

      <footer className="footer-section footer-section-compact">
        <div className="footer-bottom">
          <p className="footer-copyright" suppressHydrationWarning>
            {t('Footer.bottomBar.copyright', { year: new Date().getFullYear() })}
          </p>
          <div className="footer-legal">
            <a href={`/${locale}/privacy`}>{t('Footer.bottomBar.privacy')}</a>
            <a href={`/${locale}/terms`}>{t('Footer.bottomBar.terms')}</a>
            <a href={home}>{t('Navbar.brand')}</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
