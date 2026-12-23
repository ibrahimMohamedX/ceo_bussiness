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

  // The form can only write when the server has database credentials. A preview
  // deployment deliberately does not, so it shows a disabled state instead of a
  // button that spins: no preview visitor can create an inquiry in production.
  const formEnabled = Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY,
  )

  return (
    <ContactPageClient
      locale={locale}
      siteSettings={siteSettings}
      formEnabled={formEnabled}
    />
  )
}
