import { getFeaturedProjects } from '@/src/lib/public/projects'
import { getSiteSettings } from '@/src/lib/public/settings'
import { getFeaturedTestimonials } from '@/src/lib/public/testimonials'
import { getPublishedFaqs } from '@/src/lib/public/faq'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.home' })
  return pageMetadata({ locale, path: '', title: t('title'), description: t('description') })
}
import Home2 from './Home2'

/* ------------------------------------------------------------------ */
/*  Homepage (Server Component)                                       */
/*  Fetches featured projects and testimonials, delegates to client   */
/* ------------------------------------------------------------------ */
export const dynamic = 'force-dynamic'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const featuredProjects = await getFeaturedProjects(6)
  const featuredTestimonials = await getFeaturedTestimonials(6)
  const faqs = await getPublishedFaqs()
  const siteSettings = await getSiteSettings()

  // featuredTestimonials and faqs are still fetched for the pages that use
  // them; the redesigned homepage shows work, offer, process and contact only.
  void featuredTestimonials
  void faqs

  return (
    <Home2 locale={locale} projects={featuredProjects} siteSettings={siteSettings} />
  )
}
