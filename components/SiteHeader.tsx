'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { Brand } from '@/components/Brand'
import { useTheme } from '@/app/[locale]/Providers'
import { contactHref } from '@/src/lib/project-cta'
import type { PublicSiteSettings } from '@/src/lib/public/settings'

/**
 * Site header used by the redesigned pages.
 *
 * Deliberately plain: a wordmark, four destinations, one action. The old header
 * carried seven anchors into sections that mostly repeated each other, which is
 * part of why the site read as a template.
 */
export function SiteHeader({
  locale,
  siteSettings,
  current,
  path = '',
  hideTheme = false,
}: {
  locale: string
  siteSettings: PublicSiteSettings | null
  current?: 'work' | 'services' | 'about' | 'contact'
  /** Locale-relative path of the current page, so the switcher keeps the page. */
  path?: string
  /** Hide the theme switch on a page that only exists in one theme. */
  hideTheme?: boolean
}) {
  const t = useTranslations()
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const links = [
    { key: 'work', href: `/${locale}/portfolio`, label: t('Home2.nav.work') },
    { key: 'services', href: `/${locale}/services`, label: t('Home2.nav.services') },
    { key: 'about', href: `/${locale}/about`, label: t('Home2.nav.about') },
    { key: 'contact', href: contactHref(locale), label: t('Home2.nav.contact') },
  ] as const

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Brand locale={locale} home={`/${locale}`} siteSettings={siteSettings} />

        <nav className="site-nav" aria-label={t('Home2.nav.label')}>
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={current === link.key ? 'is-current' : undefined}
              aria-current={current === link.key ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <div className="site-locale">
            <a
              href={`/en${path}`}
              className={locale === 'en' ? 'is-active' : undefined}
              aria-label="English"
            >
              EN
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={`/ar${path}`}
              className={locale === 'ar' ? 'is-active' : undefined}
              aria-label="العربية"
            >
              AR
            </a>
          </div>

          {!hideTheme && (
            <button
              type="button"
              className="site-theme"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              aria-label={t('Navbar.themeLabel')}
            >
              {resolvedTheme === 'dark' ? '☾' : '☀'}
            </button>
          )}

          <a className="site-cta" href={contactHref(locale)}>
            {t('Home2.nav.cta')} <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="site-menu-button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t('Home2.nav.close') : t('Home2.nav.menu')}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="site-mobile-panel">
          {links.map((link) => (
            <a key={link.key} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="site-mobile-cta" href={contactHref(locale)} onClick={() => setOpen(false)}>
            {t('Home2.nav.cta')} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  )
}
