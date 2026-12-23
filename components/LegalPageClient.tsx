'use client'

import { ArrowLeft } from 'lucide-react'

import { Brand } from '@/components/Brand'
import { getCompanyEmail } from '@/src/lib/project-cta'
import type { PublicSiteSettings } from '@/src/lib/public/settings'

export type LegalSection = { heading: string; body: string[] }

export default function LegalPageClient({
  locale,
  title,
  intro,
  updated,
  sections,
  siteSettings,
}: {
  locale: string
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
  siteSettings: PublicSiteSettings | null
}) {
  const home = `/${locale}`
  const isAr = locale === 'ar'

  return (
    <main className="foundation-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <Brand locale={locale} home={home} siteSettings={siteSettings} />
        <div className="nav-controls">
          <a className="legal-back" href={home}>
            <ArrowLeft size={16} aria-hidden="true" />
            {isAr ? 'رجوع للموقع' : 'Back to the site'}
          </a>
        </div>
      </nav>

      <article className="legal-page" dir={isAr ? 'rtl' : 'ltr'}>
        <p className="eyebrow">
          <span className="eyebrow-dot" /> {updated}
        </p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>

        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <p className="legal-contact">
          {isAr ? 'لأي سؤال عن هذه الصفحة: ' : 'Questions about this page: '}
          <a href={`mailto:${getCompanyEmail(siteSettings)}`}>
            {getCompanyEmail(siteSettings)}
          </a>
        </p>
      </article>

      <footer className="footer-section footer-section-compact">
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Archai Solutions
          </p>
          <div className="footer-legal">
            <a href={`/${locale}/contact`}>{isAr ? 'اتصل بنا' : 'Contact'}</a>
            <a href={`/${locale}/privacy`}>{isAr ? 'الخصوصية' : 'Privacy Policy'}</a>
            <a href={`/${locale}/terms`}>{isAr ? 'الشروط' : 'Terms of Service'}</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
