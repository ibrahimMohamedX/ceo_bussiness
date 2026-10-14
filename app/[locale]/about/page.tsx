import { getSiteSettings } from '@/src/lib/public/settings'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.about' })
  return pageMetadata({ locale, path: '/about', title: t('title'), description: t('description') })
}
import AboutPageClient from './AboutPageClient'

/* ------------------------------------------------------------------ */
/*  About (Server Component)                                          */
/*  Fetches the site settings singleton (company info / social links) */
/*  and delegates rendering to the client component.                  */
/* ------------------------------------------------------------------ */
export const dynamic = 'force-dynamic'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const siteSettings = await getSiteSettings()

  return <AboutPageClient locale={locale} siteSettings={siteSettings} />
}