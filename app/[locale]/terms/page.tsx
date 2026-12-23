import type { Metadata } from 'next'

import LegalPageClient, { type LegalSection } from '@/components/LegalPageClient'
import { getSiteSettings } from '@/src/lib/public/settings'
import { pageMetadata } from '@/src/lib/seo'

const UPDATED = 'Last updated: 23 December 2026'
const UPDATED_AR = 'آخر تحديث: ٢٣ ديسمبر ٢٠٢٦'

const EN: LegalSection[] = [
  {
    heading: 'What this covers',
    body: [
      'These terms apply to the Archai Solutions website and to the first contact you make through it. Any actual project is governed by the written proposal you and we agree on, and where that proposal conflicts with this page the proposal wins.',
    ],
  },
  {
    heading: 'Quotes and scope',
    body: [
      'Nothing on this site is an offer or a fixed price. Scope, timeline and cost are set in a written proposal after we understand the work. Changes to scope are agreed in writing before they are built.',
    ],
  },
  {
    heading: 'What we ask of you',
    body: [
      'Timely feedback, access to the people who can make decisions, and any accounts, hardware or content the work depends on. Delays in these move the timeline with them.',
    ],
  },
  {
    heading: 'Ownership',
    body: [
      'When an invoice for delivered work is paid in full, you own the custom code and assets we produced for you. We keep ownership of our own tools, libraries and general know-how, and we may show the work in our portfolio unless we agree otherwise in writing.',
    ],
  },
  {
    heading: 'Confidentiality',
    body: [
      'We treat your business information and anything you share about your product as confidential, and we do not disclose it to third parties except where needed to deliver the work or where the law requires it.',
    ],
  },
  {
    heading: 'Liability',
    body: [
      'We deliver work with reasonable skill and care. We are not liable for indirect or consequential losses, and our total liability for any engagement is limited to the fees paid for that engagement.',
    ],
  },
  {
    heading: 'Governing law',
    body: [
      'These terms are governed by the laws of the Arab Republic of Egypt, and the courts of Cairo have jurisdiction.',
    ],
  },
]

const AR: LegalSection[] = [
  {
    heading: 'نطاق هذه الشروط',
    body: [
      'تنطبق هذه الشروط على موقع أرشاي سوليوشنز وعلى أول تواصل يتم من خلاله. أي مشروع فعلي يحكمه العرض المكتوب الذي نتفق عليه، وإذا تعارض العرض مع هذه الصفحة يُطبَّق العرض.',
    ],
  },
  {
    heading: 'العروض والنطاق',
    body: [
      'لا شيء في هذا الموقع يُعد عرضًا أو سعرًا ثابتًا. النطاق والجدول الزمني والتكلفة تُحدَّد في عرض مكتوب بعد فهم العمل. وأي تغيير في النطاق يُتفق عليه كتابةً قبل التنفيذ.',
    ],
  },
  {
    heading: 'ما نطلبه منك',
    body: [
      'ملاحظات في الوقت المناسب، والوصول إلى من يتخذ القرار، وأي حسابات أو أجهزة أو محتوى يعتمد عليه العمل. التأخر في ذلك يؤخر الجدول الزمني بالمثل.',
    ],
  },
  {
    heading: 'الملكية',
    body: [
      'عند سداد قيمة العمل المُسلَّم بالكامل تصبح مالكًا للكود والأصول التي أنتجناها لك. ونحتفظ بملكية أدواتنا ومكتباتنا وخبرتنا العامة، ويجوز لنا عرض العمل في أعمالنا السابقة ما لم نتفق كتابةً على غير ذلك.',
    ],
  },
  {
    heading: 'السرية',
    body: [
      'نتعامل مع معلومات عملك وأي شيء تشاركه عن منتجك على أنها سرية، ولا نفصح عنها لأي طرف ثالث إلا في حدود ما يتطلبه تنفيذ العمل أو ما يفرضه القانون.',
    ],
  },
  {
    heading: 'المسؤولية',
    body: [
      'ننفذ العمل بمهارة وعناية معقولتين. ولا نتحمل الخسائر غير المباشرة أو التبعية، ومسؤوليتنا الإجمالية عن أي تعاقد محدودة بقيمة الأتعاب المدفوعة عنه.',
    ],
  },
  {
    heading: 'القانون الحاكم',
    body: [
      'تخضع هذه الشروط لقوانين جمهورية مصر العربية، وتختص محاكم القاهرة بالنظر في أي نزاع.',
    ],
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isAr = locale === 'ar'
  return pageMetadata({
    locale,
    path: '/terms',
    title: isAr ? 'شروط الخدمة | أرشاي سوليوشنز' : 'Terms of Service | Archai Solutions',
    description: isAr
      ? 'شروط التعامل مع أرشاي سوليوشنز: نطاق العمل والملكية والسرية والمسؤولية.'
      : 'The terms for working with Archai Solutions: scope, ownership, confidentiality and liability.',
  })
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const isAr = locale === 'ar'
  const siteSettings = await getSiteSettings()

  return (
    <LegalPageClient
      locale={locale}
      title={isAr ? 'شروط الخدمة' : 'Terms of Service'}
      intro={
        isAr
          ? 'قواعد واضحة للتعامل معنا، مكتوبة بلغة بسيطة.'
          : 'Clear rules for working with us, written in plain language.'
      }
      updated={isAr ? UPDATED_AR : UPDATED}
      sections={isAr ? AR : EN}
      siteSettings={siteSettings}
    />
  )
}
