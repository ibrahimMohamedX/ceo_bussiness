import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { pageMetadata } from '@/src/lib/seo'
import { getSiteSettings } from '@/src/lib/public/settings'
import ContactPageClient from './ContactPageClient'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.contact' })
  return pageMetadata({
    locale,
    path: '/contact',
    title: t('title'),
    description: t('description'),
  })
}

export const dynamic = 'force-dynamic'

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const siteSettings = await getSiteSettings()

  return <ContactPageClient locale={locale} siteSettings={siteSettings} />
}
