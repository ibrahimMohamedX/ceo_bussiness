import { getPublishedProjects } from '@/src/lib/public/projects'
import { getSiteSettings } from '@/src/lib/public/settings'
import PortfolioPageClient from './PortfolioPageClient'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.portfolio' })
  return pageMetadata({ locale, path: '/portfolio', title: t('title'), description: t('description') })
}

/* ------------------------------------------------------------------ */
/*  Portfolio page (Server Component)                                  */
/*  Fetches published projects and passes to client component         */
/* ------------------------------------------------------------------ */
export const dynamic = 'force-dynamic'

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const projects = await getPublishedProjects()
  const siteSettings = await getSiteSettings()

  return <PortfolioPageClient locale={locale} projects={projects} siteSettings={siteSettings} />
}