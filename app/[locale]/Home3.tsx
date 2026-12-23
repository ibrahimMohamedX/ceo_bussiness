'use client'

import { useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'

import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import {
  contactHref,
  getCompanyEmail,
  getCompanyPhoneDigits,
  getCompanyPhoneDisplay,
} from '@/src/lib/project-cta'
import type { PublicProject } from '@/src/lib/public/projects'
import { PORTFOLIO_EXAMPLES } from '@/content/portfolio-seed'
import type { PublicSiteSettings } from '@/src/lib/public/settings'

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? ''

/** Same Cloudinary delivery transform the other pages use. */
function shot(publicId: string | undefined, width = 1200): string {
  if (!publicId || !CLOUD) return ''
  const path = publicId.split('/').map(encodeURIComponent).join('/')
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,w_${width}/${path}`
}

/**
 * Home3 — the "mix" direction.
 *
 * Structure and palette follow the Aetherfield reference the user picked as
 * his base: a calm paper ground, hairline rules, a metrics band under the
 * hero, quiet editorial sections. Energy comes from Positivus where it helps:
 * heavier display type, one lime accent used on a handful of moments only,
 * and a hard-edged card grid for the work and the services.
 *
 * Every number printed on this page is counted from the site's own data; the
 * background is the same living canvas, retuned for a light page.
 */
export default function Home3({
  locale,
  projects,
  siteSettings,
}: {
  locale: string
  projects: PublicProject[]
  siteSettings: PublicSiteSettings | null
}) {
  const t = useTranslations()
  const isAr = locale === 'ar'
  const pick = (value?: { en?: string; ar?: string } | null) =>
    (isAr ? value?.ar : value?.en)?.trim() || value?.en?.trim() || ''

  const cards = projects.length
    ? projects.slice(0, 6).map((project) => {
        const cover = project.media?.find((item) => item.isCover) ?? project.media?.[0]
        return {
          key: project.id,
          href: `/${locale}/portfolio/${project.slug}`,
          category: project.category,
          title: pick(project.title),
          summary: pick(project.summary),
          image: shot(cover?.publicId, 1200),
        }
      })
    : PORTFOLIO_EXAMPLES.map((example) => ({
        key: example.slug,
        href: `/${locale}/portfolio/${example.slug}`,
        category: example.category,
        title: pick(example.title),
        summary: pick(example.summary),
        image: shot(example.publicId, 1200),
      }))

  // The metric band counts what is actually on this page, not a marketing
  // figure: the cards below, the three service lines, the two languages the
  // site is written in, and the reply time already promised in the contact
  // copy.
  const metrics = [
    { key: 'systems', value: String(cards.length), label: t('Home3.metrics.systems') },
    { key: 'services', value: t('Home3.metrics.servicesValue'), label: t('Home3.metrics.services') },
    { key: 'languages', value: t('Home3.metrics.languagesValue'), label: t('Home3.metrics.languages') },
    { key: 'reply', value: t('Home3.metrics.replyValue'), label: t('Home3.metrics.reply') },
  ]

  return (
    <div className="v3-page" data-bg-theme="light">
      <SiteHeader locale={locale} siteSettings={siteSettings} path="" hideTheme />

      <main className="v3-main">
        {/* Hero ------------------------------------------------------ */}
        <section className="v3-hero">
          <div className="v3-wrap">
            <span className="v3-pill">{t('Home2.hero.eyebrow')}</span>
            <h1>
              {t('Home2.hero.title1')}
              <br />
              <em>{t('Home2.hero.title2')}</em>
            </h1>
            <p className="v3-lead">{t('Home2.hero.lead')}</p>
            <div className="v3-actions">
              <a className="v3-btn v3-btn-primary" href={contactHref(locale)}>
                {t('Home2.hero.primary')} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="v3-btn v3-btn-ghost" href={`/${locale}/portfolio`}>
                {t('Home2.hero.secondary')}
              </a>
            </div>
            <p className="v3-hero-note">{t('Home3.hero.note')}</p>
          </div>
        </section>

        {/* Metrics band --------------------------------------------- */}
        <section className="v3-metrics" aria-label={t('Home3.metrics.systems')}>
          <div className="v3-wrap v3-metrics-grid">
            {metrics.map((metric) => (
              <div className="v3-metric" key={metric.key}>
                <span className="v3-metric-value">{metric.value}</span>
                <span className="v3-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Work ------------------------------------------------------ */}
        <section className="v3-section" id="work">
          <div className="v3-wrap">
            <div className="v3-section-head">
              <div>
                <p className="v3-kicker">{t('Home3.kickers.work')}</p>
                <h2>{t('Home2.work.title')}</h2>
                <p className="v3-section-lead">{t('Home2.work.lead')}</p>
              </div>
              <a href={`/${locale}/portfolio`} className="v3-more">
                {t('Home2.work.all')} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="v3-work">
              {cards.map((card) => (
                <a key={card.key} className="v3-card" href={card.href}>
                  <span className="v3-card-media">
                    {card.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={card.image}
                        alt={card.title}
                        width={1200}
                        height={900}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : null}
                  </span>
                  <span className="v3-card-body">
                    <span className="v3-card-tag">{card.category}</span>
                    <strong>{card.title}</strong>
                    <span className="v3-card-summary">{card.summary}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Services -------------------------------------------------- */}
        <section className="v3-band" id="services">
          <div className="v3-wrap">
            <div className="v3-section-head">
              <div>
                <p className="v3-kicker">{t('Home3.kickers.services')}</p>
                <h2>{t('Home2.services.title')}</h2>
                <p className="v3-section-lead">{t('Home2.services.lead')}</p>
              </div>
              <a href={`/${locale}/services`} className="v3-more">
                {t('Home2.services.all')} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="v3-services">
              {(['systems', 'embedded', 'product'] as const).map((key, index) => (
                <article key={key} className="v3-offer">
                  <span className="v3-offer-num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{t(`Home2.services.items.${key}.title`)}</h3>
                  <p>{t(`Home2.services.items.${key}.body`)}</p>
                  <ul>
                    {(t.raw(`Home2.services.items.${key}.points`) as string[]).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process --------------------------------------------------- */}
        <section className="v3-section" id="process">
          <div className="v3-wrap">
            <p className="v3-kicker">{t('Home3.kickers.process')}</p>
            <h2>{t('Home2.process.title')}</h2>
            <ol className="v3-steps">
              {(['one', 'two', 'three', 'four'] as const).map((key, index) => (
                <li key={key} className="v3-step">
                  <span className="v3-step-num">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{t(`Home2.process.steps.${key}.title`)}</strong>
                  <p>{t(`Home2.process.steps.${key}.body`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact --------------------------------------------------- */}
        <section className="v3-contact-band" id="contact">
          <div className="v3-wrap">
            <div className="v3-contact">
              <div>
                <h2>{t('Home2.contact.title')}</h2>
                <p>{t('Home2.contact.body')}</p>
              </div>
              <div className="v3-contact-actions">
                <a className="v3-btn v3-btn-lime" href={contactHref(locale)}>
                  {t('Home2.contact.cta')} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="v3-contact-line" href={`mailto:${getCompanyEmail(siteSettings)}`}>
                  {getCompanyEmail(siteSettings)}
                </a>
                <a
                  className="v3-contact-line"
                  href={`tel:+${getCompanyPhoneDigits(siteSettings)}`}
                >
                  {getCompanyPhoneDisplay(siteSettings)}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} siteSettings={siteSettings} />
    </div>
  )
}
