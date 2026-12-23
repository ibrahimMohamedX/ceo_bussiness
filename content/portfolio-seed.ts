/**
 * Public portfolio examples used when the data layer returns nothing.
 *
 * Every entry below is already published on the live site — this file adds no
 * private information and no client data. It exists so a preview deployment,
 * which deliberately has no database credentials, can still show the real work
 * instead of a misleading "0 systems".
 *
 * Production always reads Firestore first; this list is only the fallback.
 */
export interface PortfolioExample {
  slug: string
  category: string
  title: { en: string; ar: string }
  summary: { en: string; ar: string }
  publicId: string
}

export const PORTFOLIO_EXAMPLES: PortfolioExample[] = [
  {
    slug: 'wep-pos-order-management',
    category: 'software',
    title: {
      en: 'WEP POS & Order Management System',
      ar: 'نظام WEP لإدارة الطلبات ونقاط البيع',
    },
    summary: {
      en: 'A modern digital system for managing orders, sales, customers, departments, and point-of-sale operations from a centralized dashboard.',
      ar: 'نظام رقمي متكامل لإدارة الطلبات والمبيعات والعملاء والأقسام وعمليات نقاط البيع من خلال لوحة تحكم مركزية.',
    },
    publicId: 'media/project/8MMj2G0mmqXrF6besgh9/nandgjrleg7lgisbfv4w',
  },
  {
    slug: 'archai-hub-project-management',
    category: 'software',
    title: {
      en: 'Archai Hub — Project & Team Management',
      ar: 'Archai Hub — إدارة المشاريع وفريق العمل',
    },
    summary: {
      en: 'A professional workspace for managing projects, teams, tasks, and daily work in one centralized platform.',
      ar: 'منصة احترافية لإدارة المشاريع والفرق والمهام وتنظيم سير العمل من مكان واحد.',
    },
    publicId: 'media/project/mBvq0j45fnS9vNL678bX/a0chvvvp3axp7xtyxx0h',
  },
  {
    slug: 'mycard-nfc-digital-cards',
    category: 'embedded',
    title: {
      en: 'MyCard NFC — Digital Cards & Dynamic QR',
      ar: 'MyCard NFC — الكروت الرقمية وDynamic QR',
    },
    summary: {
      en: 'A smart digital identity platform combining NFC cards, digital profiles, dynamic QR codes, and hardware-based card protection.',
      ar: 'منصة هوية رقمية ذكية تجمع بين كروت NFC والملفات الشخصية الرقمية وروابط QR الديناميكية مع حماية تعتمد على هوية العتاد.',
    },
    publicId: 'media/project/LaKuX0ytEykBaAkoLxSC/rnkx6ne9rhvgh02ixtcd',
  },
  {
    slug: 'archai-idea-discovery-platform',
    category: 'software',
    title: {
      en: 'Archai Idea Discovery Platform',
      ar: 'منصة Archai لاكتشاف وتحويل الأفكار',
    },
    summary: {
      en: 'An interactive platform that helps clients turn their ideas into clear software project concepts without needing technical knowledge.',
      ar: 'منصة تفاعلية تساعد العملاء على تحويل أفكارهم إلى تصورات واضحة لمشاريع برمجية بدون الحاجة إلى معرفة تقنية.',
    },
    publicId: 'media/project/zbFGDoOIZYPfT6p8rtdr/jql3bacppqhhstvi17gm',
  },
  {
    slug: 'archai-tasks-center',
    category: 'software',
    title: {
      en: 'Archai Tasks Center',
      ar: 'مركز Archai لإدارة المهام',
    },
    summary: {
      en: 'A centralized task management platform for organizing work, tracking tasks, and improving team productivity.',
      ar: 'منصة مركزية لإدارة المهام وتنظيم العمل ومتابعة التنفيذ وتحسين إنتاجية فرق العمل.',
    },
    publicId: 'media/project/r7CSkFcbFQG0At3foVLy/xnlurpr06xzenzjr8mpc',
  },
  {
    slug: 'campaignflow-content-scheduler',
    category: 'software',
    title: {
      en: 'CampaignFlow — Content Scheduler',
      ar: 'CampaignFlow — جدولة وإدارة محتوى الحملات',
    },
    summary: {
      en: 'A smart content scheduling platform for planning campaigns, organizing posts and stories, and managing publishing workflows from one calendar.',
      ar: 'منصة ذكية لجدولة محتوى الحملات وتنظيم المنشورات والقصص وإدارة عمليات النشر من خلال تقويم مركزي.',
    },
    publicId: 'media/project/tSCPlhNrOsgTXbQHbxwl/jqb7jivkokzvpjebvvvk',
  },
]
