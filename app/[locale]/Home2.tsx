'use client'

import { useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'

import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { contactHref, getCompanyEmail, getCompanyPhoneDisplay } from '@/src/lib/project-cta'
import type { PublicProject } from '@/src/lib/public/projects'
import { PORTFOLIO_EXAMPLES } from '@/content/portfolio-seed'
import type { PublicSiteSettings } from '@/src/lib/public/settings'

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? ''

/**
 * Delivery URL with a sane transform. The stored assets are full-size PNG
 * screenshots; asking Cloudinary for a 1200px auto-format WebP is the single
 * cheapest way to stop shipping 3840px PNGs to a phone.
 */
function shot(publicId: string | undefined, width = 1200): string {
  if (!publicId || !CLOUD) return ''
  const path = publicId.split('/').map(encodeURIComponent).join('/')
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,w_${width}/${path}`
}

export default function Home2({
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

  // Production reads Firestore. A preview has no database credentials by
  // design, so it falls back to examples that are already public on the live
  // site rather than showing a misleading empty grid.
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

  return (
    <>
      <SiteHeader locale={locale} siteSettings={siteSettings} path="" />

      <main className="v2">
        {/* Hero ------------------------------------------------------- */}
        <section className="v2-hero">
          <p className="v2-eyebrow">{t('Home2.hero.eyebrow')}</p>
          <h1>
            {t('Home2.hero.title1')}
            <br />
            <span>{t('Home2.hero.title2')}</span>
          </h1>
          <p className="v2-lead">{t('Home2.hero.lead')}</p>
          <div className="v2-actions">
            <a className="v2-button v2-button-primary" href={contactHref(locale)}>
              {t('Home2.hero.primary')} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="v2-button" href={`/${locale}/portfolio`}>
              {t('Home2.hero.secondary')}
            </a>
          </div>

          <dl className="v2-facts">
            {projects.length > 0 && (
              <div>
                <dt>{t('Home2.facts.systems.label')}</dt>
                <dd>{projects.length}</dd>
              </div>
            )}
            <div>
              <dt>{t('Home2.facts.focus.label')}</dt>
              <dd>{t('Home2.facts.focus.value')}</dd>
            </div>
            <div>
              <dt>{t('Home2.facts.languages.label')}</dt>
              <dd>{t('Home2.facts.languages.value')}</dd>
            </div>
            <div>
              <dt>{t('Home2.facts.base.label')}</dt>
              <dd>{t('Home2.facts.base.value')}</dd>
            </div>
          </dl>
        </section>

        {/* Work ------------------------------------------------------- */}
        <section className="v2-section" id="work">
          <div className="v2-section-head">
            <h2>{t('Home2.work.title')}</h2>
            <a href={`/${locale}/portfolio`} className="v2-more">
              {t('Home2.work.all')} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="v2-section-lead">{t('Home2.work.lead')}</p>

          <div className="v2-grid">
            {cards.map((card) => (
              <a key={card.key} className="v2-card" href={card.href}>
                <span className="v2-card-media">
                  {card.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={card.image}
                      alt={card.title}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="v2-card-media-empty" aria-hidden="true" />
                  )}
                </span>
                <span className="v2-card-body">
                  <span className="v2-card-tag">{card.category}</span>
                  <strong>{card.title}</strong>
                  <span className="v2-card-summary">{card.summary}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* What we do ------------------------------------------------- */}
        <section className="v2-section" id="services">
          <div className="v2-section-head">
            <h2>{t('Home2.services.title')}</h2>
            <a href={`/${locale}/services`} className="v2-more">
              {t('Home2.services.all')} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="v2-section-lead">{t('Home2.services.lead')}</p>

          <div className="v2-offers">
            {(['systems', 'embedded', 'product'] as const).map((key) => (
              <article key={key} className="v2-offer">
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
        </section>

        {/* How we work ------------------------------------------------ */}
        <section className="v2-section" id="process">
          <h2>{t('Home2.process.title')}</h2>
          <ol className="v2-steps">
            {(['one', 'two', 'three', 'four'] as const).map((key, index) => (
              <li key={key}>
                <span className="v2-step-number">{String(index + 1).padStart(2, '0')}</span>
                <strong>{t(`Home2.process.steps.${key}.title`)}</strong>
                <p>{t(`Home2.process.steps.${key}.body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact ---------------------------------------------------- */}
        <section className="v2-contact" id="contact">
          <div>
            <h2>{t('Home2.contact.title')}</h2>
            <p>{t('Home2.contact.body')}</p>
          </div>
          <div className="v2-contact-actions">
            <a className="v2-button v2-button-primary" href={contactHref(locale)}>
              {t('Home2.contact.cta')} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="v2-contact-line" href={`mailto:${getCompanyEmail(siteSettings)}`}>
              {getCompanyEmail(siteSettings)}
            </a>
            <a
              className="v2-contact-line"
              href={`tel:+${getCompanyPhoneDisplay(siteSettings).replace(/[^\d]/g, '')}`}
            >
              {getCompanyPhoneDisplay(siteSettings)}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} siteSettings={siteSettings} />
    </>
  )
}
