import type { Metadata } from 'next'

import LegalPageClient, { type LegalSection } from '@/components/LegalPageClient'
import { getSiteSettings } from '@/src/lib/public/settings'
import { pageMetadata } from '@/src/lib/seo'

const UPDATED = 'Last updated: 23 December 2026'
const UPDATED_AR = 'آخر تحديث: ٢٣ ديسمبر ٢٠٢٦'

const EN: LegalSection[] = [
  {
    heading: 'Who we are',
    body: [
      'Archai Solutions is a software and embedded systems studio based in Cairo, Egypt. This policy explains what happens to the information you give us through this website.',
    ],
  },
  {
    heading: 'What we collect',
    body: [
      'When you send the contact form we collect your name, email address, and any phone number, company name, budget range and message you choose to include.',
      'We also collect basic, aggregated usage statistics: which pages were opened, roughly where the visitor came from, and which site referred them. These statistics are not linked to your identity.',
    ],
  },
  {
    heading: 'Why we use it',
    body: [
      'Your contact details are used to reply to your inquiry and to discuss the project you described. We do not sell your details, and we do not add you to a marketing list without asking you first.',
    ],
  },
  {
    heading: 'Who processes it',
    body: [
      'The site runs on Vercel. Inquiries are stored in Google Firebase (Firestore). Images are hosted on Cloudinary. These providers process data on our behalf and are bound by their own security and data-protection terms.',
    ],
  },
  {
    heading: 'How long we keep it',
    body: [
      'Inquiries are kept while the conversation or the project is active, and for up to two years afterwards so we can answer follow-up questions. You can ask us to delete yours at any time.',
    ],
  },
  {
    heading: 'Your choices',
    body: [
      'You can ask us what we hold about you, ask for a copy, ask for a correction, or ask us to delete it. Write to the address at the bottom of this page and we will answer within a reasonable time.',
    ],
  },
]

const AR: LegalSection[] = [
  {
    heading: 'من نحن',
    body: [
      'أرشاي سوليوشنز استوديو برمجيات وأنظمة مدمجة مقره القاهرة، مصر. توضح هذه الصفحة ما يحدث للمعلومات التي ترسلها لنا من خلال هذا الموقع.',
    ],
  },
  {
    heading: 'ما نجمعه',
    body: [
      'عند إرسال نموذج التواصل نجمع اسمك وبريدك الإلكتروني، وأي رقم هاتف أو اسم شركة أو ميزانية أو رسالة تختار إضافتها.',
      'نجمع أيضًا إحصاءات استخدام عامة ومجمعة: الصفحات التي فُتحت، والمصدر التقريبي للزيارة، والموقع الذي أحال الزائر. هذه الإحصاءات غير مرتبطة بهويتك.',
    ],
  },
  {
    heading: 'لماذا نستخدمها',
    body: [
      'نستخدم بيانات التواصل للرد على استفسارك ومناقشة المشروع الذي وصفته. لا نبيع بياناتك، ولا نضيفك إلى أي قائمة تسويق دون موافقتك.',
    ],
  },
  {
    heading: 'من يعالج البيانات',
    body: [
      'الموقع يعمل على Vercel، والاستفسارات تُخزَّن في Google Firebase، والصور تُستضاف على Cloudinary. هؤلاء المزودون يعالجون البيانات نيابة عنا ويلتزمون بسياساتهم في الأمان وحماية البيانات.',
    ],
  },
  {
    heading: 'مدة الاحتفاظ',
    body: [
      'نحتفظ بالاستفسارات مدة سير المحادثة أو المشروع، وحتى عامين بعدها للإجابة على أي أسئلة لاحقة. يمكنك أن تطلب حذف بياناتك في أي وقت.',
    ],
  },
  {
    heading: 'خياراتك',
    body: [
      'يمكنك أن تسألنا عما نحتفظ به عنك، أو تطلب نسخة منه، أو تصحيحه، أو حذفه. راسلنا على العنوان أسفل الصفحة وسنرد في وقت معقول.',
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
    path: '/privacy',
    title: isAr ? 'سياسة الخصوصية | أرشاي سوليوشنز' : 'Privacy Policy | Archai Solutions',
    description: isAr
      ? 'كيف تجمع أرشاي سوليوشنز بياناتك من هذا الموقع وكيف تستخدمها وتحتفظ بها.'
      : 'How Archai Solutions collects, uses and keeps the information you send through this website.',
  })
}

export default async function PrivacyPage({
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
      title={isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
      intro={
        isAr
          ? 'نحترم بياناتك ونستخدمها فقط للرد عليك ولتشغيل هذا الموقع.'
          : 'We respect your data and use it only to answer you and to run this website.'
      }
      updated={isAr ? UPDATED_AR : UPDATED}
      sections={isAr ? AR : EN}
      siteSettings={siteSettings}
    />
  )
}
