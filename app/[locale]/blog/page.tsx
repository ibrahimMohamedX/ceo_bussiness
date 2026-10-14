import { getPublishedBlogPosts, getBlogPostCategories, getBlogPostTags } from '@/src/lib/public/blog'
import { getSiteSettings } from '@/src/lib/public/settings'
import BlogPageClient from './BlogPageClient'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { pageMetadata } from '@/src/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.blog' })
  return pageMetadata({ locale, path: '/blog', title: t('title'), description: t('description') })
}

/* ------------------------------------------------------------------ */
/*  Blog page (Server Component)                                       */
/*  Fetches published blog posts, categories, and tags                */
/*  Passes data to client component                                   */
/* ------------------------------------------------------------------ */
export const dynamic = 'force-dynamic'

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [posts, categories, tags] = await Promise.all([
    getPublishedBlogPosts(),
    getBlogPostCategories(),
    getBlogPostTags(),
  ])

  const siteSettings = await getSiteSettings()

  return <BlogPageClient locale={locale} posts={posts} categories={categories} tags={tags} siteSettings={siteSettings} />
}