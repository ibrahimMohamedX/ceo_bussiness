import { getPublishedServices } from '@/src/lib/public/services'
import { getSiteSettings } from '@/src/lib/public/settings'
import ServicesPageClient from './ServicesPageClient'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.services' })
  return pageMetadata({ locale, path: '/services', title: t('title'), description: t('description') })
}

/* ------------------------------------------------------------------ */
/*  Services page (Server Component)                                   */
/*  Fetches published services                                         */
/*  Passes data to client component                                    */
/* ------------------------------------------------------------------ */
export const dynamic = 'force-dynamic'

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const services = await getPublishedServices()
  const siteSettings = await getSiteSettings()

  return <ServicesPageClient locale={locale} services={services} siteSettings={siteSettings} />
}