"use client";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaXTwitter,
} from "react-icons/fa6";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "./Providers";
import {
  ArrowUpRight,
  CircleCheckBig,
  Code2,
  Cpu,
  Database,
  Factory,
  GitBranch,
  HeartPulse,
  LifeBuoy,
  Microchip,
  Radio,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Brain,
  BrainCircuit,
  DraftingCompass,
  Orbit,
  Telescope,
  Workflow,
  Wrench,
  Zap,
  Box,
  SlidersHorizontal,
  Move,
  Terminal,
  FileCode,
  CircuitBoard,
  Grid,
  Cog as CogIcon,
  Wifi,
  Bluetooth,
  Cable,
  Link,
  Network,
  Layers,
  Globe,
  Plug,
  Apple,
  Bot,
  Eye,
  MessageSquare,
  Truck,
  Cloud,
  Quote,
  Plus,
  Briefcase,
  Camera,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { ref as storageRef, getDownloadURL } from "firebase/storage";
import { firebaseStorage } from "@/src/lib/firebase/client";
import { cloudinaryUrl } from "@/src/lib/cloudinary/url";
import type { PublicProject } from "@/src/lib/public/projects";
import type { PublicTestimonial } from "@/src/lib/public/testimonials";
import type { PublicFaq } from "@/src/lib/public/faq";
import type { PublicSiteSettings } from "@/src/lib/public/settings";
import {
  getEngineersWhatsAppUrl,
  getProjectCtaUrl,
} from "@/src/lib/project-cta";
import {
  getCompanyEmail,
  getCompanyPhoneDigits,
  getCompanyPhoneDisplay,
} from "@/src/lib/project-cta";
import { Brand } from "@/components/Brand";
import { FooterBrandLogo } from "@/components/FooterBrandLogo";
import { AppIcon } from "@/components/AppIcon";
import { MobileMenu } from "@/components/MobileMenu";
import { Reveal } from "@/components/Reveal";
import { HardwareLineup, PartsPanel } from "@/components/HardwareSections";

/* ------------------------------------------------------------------ */
/*  EYEBROW â€” reused section label (site-consistent)                   */
/* ------------------------------------------------------------------ */
function Eyebrow({ label }: { label: string }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" /> {label}
    </div>
  );
}

/* Resolve a media record -> display URL.

   Cloudinary records resolve synchronously from publicId (delivery URLs are
   public and need no credentials, so nothing sensitive reaches the browser).
   Legacy records that only carry a Firebase storagePath are still resolved via
   getDownloadURL â€” retained solely for pre-migration documents. */
function useMediaUrl(
  media:
    | {
        publicId?: string | null;
        resourceType?: "image" | "video" | null;
        storagePath?: string | null;
      }
    | null
    | undefined,
): string {
  const publicId = media?.publicId ?? "";
  const resourceType = media?.resourceType ?? "image";
  const path = media?.storagePath ?? "";

  const direct = cloudinaryUrl(publicId, resourceType);
  const [legacyUrl, setLegacyUrl] = useState("");

  useEffect(() => {
    // Cloudinary records need no async resolution.
    if (direct || !path) {
      setLegacyUrl("");
      return;
    }
    let cancelled = false;
    getDownloadURL(storageRef(firebaseStorage, path))
      .then((resolved) => {
        if (!cancelled) setLegacyUrl(resolved);
      })
      .catch(() => {
        if (!cancelled) setLegacyUrl("");
      });
    return () => {
      cancelled = true;
    };
  }, [direct, path]);

  return direct || legacyUrl;
}

interface HomepageClientProps {
  locale: string;
  featuredProjects: PublicProject[];
  featuredTestimonials: PublicTestimonial[];
  faqs: PublicFaq[];
  siteSettings: PublicSiteSettings | null;
}

/* ------------------------------------------------------------------ */
/*  DigitalCore — interactive 3D orbital core.                         */
/*  A stereoscopic CSS-3D scene (no libraries): a tick instrument      */
/*  disc, three tilted orbital planes with spinning rings and         */
/*  glowing nodes, and a layered orb over a deep back glow. The        */
/*  scene tilts toward the pointer (lerped via --tilt-x/y) and drifts  */
/*  in a gentle idle sway; taps fire energy pulse rings. Pure         */
/*  transform/opacity animations, both themes, reduced-motion safe.   */
/* ------------------------------------------------------------------ */

function DigitalCore({ t }: { t: ReturnType<typeof useTranslations> }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [pulses, setPulses] = useState<number[]>([]);

  /* Pointer-driven tilt — fine pointers only, lerped every frame;
     returns to a slow autonomous sway when the pointer leaves. */
  useEffect(() => {
    const scene = sceneRef.current;
    if (
      !scene ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    )
      return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let idle = true;
    let raf = 0;

    const loop = (now: number) => {
      if (idle) {
        const time = now / 1000;
        targetX = Math.sin(time * 0.32) * 5;
        targetY = Math.cos(time * 0.24) * 7;
      }
      curX += (targetX - curX) * 0.055;
      curY += (targetY - curY) * 0.055;
      scene.style.setProperty("--tilt-x", `${curX.toFixed(3)}deg`);
      scene.style.setProperty("--tilt-y", `${curY.toFixed(3)}deg`);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (event: PointerEvent) => {
      const bounds = scene.getBoundingClientRect();
      const nx = (event.clientX - bounds.left) / bounds.width - 0.5;
      const ny = (event.clientY - bounds.top) / bounds.height - 0.5;
      idle = false;
      targetY = nx * 26;
      targetX = -ny * 20;
    };
    const onLeave = () => {
      idle = true;
    };

    scene.addEventListener("pointermove", onMove, { passive: true });
    scene.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* Tap / click → expanding energy pulse rings from the core. */
  const firePulse = useCallback(() => {
    setPulses((v) => [...v.slice(-2), Date.now()]);
  }, []);

  return (
    <figure className="core-v4" aria-labelledby="core-caption">
      <div
        ref={sceneRef}
        className="core-scene"
        onPointerDown={firePulse}
      >
        <div className="core-3d" aria-hidden="true">
          <div className="core-back-glow" />

          {/* Instrument tick disc — facing the viewer, behind the orb */}
          <div className="core-disc" />

          {/* Orbital plane A — large dashed ring, two nodes */}
          <div className="orbit-plane orbit-plane--a">
            <div className="orbit-spin">
              <div className="orbit-ring orbit-ring--dash" />
              <span className="orbit-node" />
              <span className="orbit-node orbit-node--minor" />
            </div>
          </div>

          {/* Orbital plane B — steep tilt, energy arc + minor node */}
          <div className="orbit-plane orbit-plane--b">
            <div className="orbit-spin">
              <div className="orbit-ring" />
              <div className="orbit-ring orbit-ring--arc" />
              <span className="orbit-node orbit-node--minor" />
            </div>
          </div>

          {/* Orbital plane C — small, fast node */}
          <div className="orbit-plane orbit-plane--c">
            <div className="orbit-spin">
              <div className="orbit-ring orbit-ring--soft" />
              <span className="orbit-node orbit-node--fast" />
            </div>
          </div>

          {/* Near-front equator ring */}
          <div className="orbit-plane orbit-plane--eq">
            <div className="orbit-spin">
              <div className="orbit-ring orbit-ring--faint" />
            </div>
          </div>

          {/* The layered orb */}
          <div className="orb">
            <span className="orb-halo" />
            <span className="orb-shell" />
            <span className="orb-nucleus" />
          </div>

          {/* Tap energy pulses */}
          {pulses.map((id) => (
            <span
              key={id}
              className="core-pulse"
              onAnimationEnd={() =>
                setPulses((v) => v.filter((p) => p !== id))
              }
            />
          ))}
        </div>

        <div className="hud-chip hud-chip--tl">DIGITAL CORE / 001</div>
        <div className="hud-chip hud-chip--tr">
          <span className="hud-pulse-dot" aria-hidden="true" />
          SYS ONLINE
        </div>
      </div>

      <ul className="core-disciplines" aria-label="Engineering disciplines">
        <li>
          <b>{t("Hero.coreLabels.ai")}</b>
          <span>{t("Hero.coreLabels.aiVerbs")}</span>
        </li>
        <li>
          <b>{t("Hero.coreLabels.software")}</b>
          <span>{t("Hero.coreLabels.softwareVerbs")}</span>
        </li>
        <li>
          <b>{t("Hero.coreLabels.embedded")}</b>
          <span>{t("Hero.coreLabels.embeddedVerbs")}</span>
        </li>
        <li>
          <b>{t("Hero.coreLabels.impact")}</b>
          <span>{t("Hero.coreLabels.impactVerbs")}</span>
        </li>
      </ul>

      <div className="hud-chip hud-chip--status" role="status" aria-live="polite">
        <span className="hud-pulse-dot" aria-hidden="true" />
        {t("Hero.coreStatus")}
      </div>

      <figcaption id="core-caption" className="sr-only">
        A layered visualization of a digital engineering core connecting
        artificial intelligence, software engineering, embedded systems, and
        real-world impact.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/*  Technologies section component                                    */
/* ------------------------------------------------------------------ */

const techCategories = [
  { key: "frontend", icon: Code2 },
  { key: "backend", icon: Server },
  { key: "embedded", icon: Microchip },
  { key: "ai", icon: Brain },
  { key: "cloud", icon: Cloud },
  { key: "iot", icon: Wifi },
  { key: "mobile", icon: Smartphone },
] as const;

const whyProjexCards = [
  { key: "quality", icon: ShieldCheck },
  { key: "e2e", icon: Workflow },
  { key: "hardware", icon: Cpu },
  { key: "modern", icon: Zap },
  { key: "delivery", icon: Truck },
  { key: "support", icon: LifeBuoy },
] as const;

const techIconMap: Record<string, LucideIcon> = {
  Code2,
  Zap,
  SlidersHorizontal,
  Box,
  Move,
  Server,
  Terminal,
  Cpu,
  Shield,
  Database,
  Microchip,
  CogIcon,
  CircuitBoard,
  Grid,
  Brain,
  MessageSquare,
  Link,
  Eye,
  FileCode,
  GitBranch,
  Radio,
  Wifi,
  Bluetooth,
  Cable,
  Network,
  Smartphone,
  Layers,
  Apple,
  Bot,
  Globe,
  Plug,
};

function TechnologyIcon({ name }: { name: string }) {
  const Icon = techIconMap[name] ?? Code2;
  return <AppIcon icon={Icon} size="md" />;
}

function TechnologyCategory({
  category,
  t,
}: {
  category: (typeof techCategories)[number];
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="tech-category">
      <div className="tech-category-header">
        <div className="tech-category-icon">
          <AppIcon icon={category.icon} size="lg" />
        </div>
        <h4>{t(`Technologies.categories.${category.key}.title`)}</h4>
      </div>
      <ul className="tech-items">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="tech-item">
            <div className="tech-icon">
              <TechnologyIcon
                name={t(
                  `Technologies.categories.${category.key}.items.${i}.icon`,
                )}
              />
            </div>
            <span className="tech-name">
              {t(`Technologies.categories.${category.key}.items.${i}.name`)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WhyProjexCard({
  card,
  t,
  index,
  featured = false,
}: {
  card: (typeof whyProjexCards)[number];
  t: ReturnType<typeof useTranslations>;
  index: number;
  featured?: boolean;
}) {
  return (
    <article
      className={`why-archai-card${featured ? " why-archai-card--featured" : ""}`}
      style={{ "--card-index": index } as React.CSSProperties}
    >
      <div className="why-archai-icon">
        <AppIcon icon={card.icon} size="xl" />
      </div>
      <div className="why-archai-card-body">
        <h3>{t(`WhyProjex.cards.${card.key}.title`)}</h3>
        <p>{t(`WhyProjex.cards.${card.key}.description`)}</p>
      </div>
    </article>
  );
}

function TestimonialCard({
  testimonial,
  locale,
  index,
}: {
  testimonial: PublicTestimonial;
  locale: string;
  index: number;
}) {
  const isAr = locale === "ar";
  return (
    <article
      className="testimonial-card"
      style={{ "--card-index": index } as React.CSSProperties}
    >
      <div className="testimonial-quote-mark" aria-hidden="true">
        <AppIcon icon={Quote} size="xl" />
      </div>
      <blockquote className="testimonial-quote">
        <p>{isAr ? testimonial.quote.ar : testimonial.quote.en}</p>
      </blockquote>
      <div className="testimonial-author">
        <span className="testimonial-name">{testimonial.personName}</span>
        <span className="testimonial-company">{testimonial.company}</span>
        <span className="testimonial-role">
          {isAr ? testimonial.role?.ar : testimonial.role?.en}
        </span>
      </div>
    </article>
  );
}

function FaqItem({
  faq,
  locale,
  index,
}: {
  faq: PublicFaq;
  locale: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const isAr = locale === "ar";
  const panelId = `faq-panel-${faq.id}`;
  const buttonId = `faq-button-${faq.id}`;

  return (
    <div
      className={`faq-item${open ? " faq-item--open" : ""}`}
      style={{ "--card-index": index } as React.CSSProperties}
    >
      <h3>
        <button
          id={buttonId}
          className="faq-question"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          type="button"
        >
          <span className="faq-question-text">
            {isAr ? faq.question.ar : faq.question.en}
          </span>
          <span className="faq-toggle" aria-hidden="true">
            <AppIcon icon={Plus} size="lg" />
          </span>
        </button>
      </h3>
      <div
        className="faq-panel-wrapper"
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
      >
        <div className="faq-panel">
          <p>{isAr ? faq.answer.ar : faq.answer.en}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FeaturedProjectCard                                                */
/*  Extracted so useMediaUrl (a hook) runs at a component's top level.  */
/*  Calling it inside .map() tied the hook count to the projects list  */
/*  length â€” a Rules of Hooks violation that crashes hydration as      */
/*  soon as the featured list changes between renders.                  */
/* ------------------------------------------------------------------ */
function FeaturedProjectCard({
  project,
  locale,
  index,
  ctaLabel,
}: {
  project: PublicProject;
  locale: string;
  index: number;
  ctaLabel: string;
}) {
  const projectLocale = locale === "ar" ? "ar" : "en";
  const title = project.title[projectLocale];
  const summary = project.summary[projectLocale];
  const coverImage =
    project.media.find((m) => m.id === project.coverMediaId) ??
    project.media[0];
  const coverUrl = coverImage?.url ?? "";

  return (
    <a className="project-card" href={`/${locale}/portfolio/${project.slug}`}>
      {coverUrl && (
        <div className="project-image-wrapper">
          <Image
            src={coverUrl}
            alt={coverImage?.alt[projectLocale] || ""}
            fill
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
            className="project-image"
            quality={80}
            loading={index === 0 ? "eager" : "lazy"}
          />
          <div className="project-overlay" aria-hidden="true" />
        </div>
      )}
      <div className="project-content">
        <h3>{title}</h3>
        <p className="project-summary">{summary}</p>
        <div className="project-tags">
          {project.technologies.slice(0, 4).map((tag, tagIndex) => (
            <span key={tagIndex} className="project-tag">
              {tag}
            </span>
          ))}
        </div>
        <span className="project-link">
          {ctaLabel} <ArrowUpRight size={14} />
        </span>
      </div>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Homepage Client Component                                          */
/* ------------------------------------------------------------------ */
export default function HomepageClient({
  locale,
  featuredProjects,
  featuredTestimonials,
  faqs,
  siteSettings,
}: HomepageClientProps) {
  const t = useTranslations();
  const { resolvedTheme, setTheme } = useTheme();

  // Toggle between dark/light
  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  // Locale href: "/en" for English, "/ar" for Arabic
  const enHref = "/en";
  const arHref = "/ar";

  // Dedicated Services page (same locale): /[locale]/services + per-discipline anchors
  const servicesHref = `/${locale}/services`;
  const servicesAnchor = (d: string) => `${servicesHref}#discipline-${d}`;

  // Dedicated Blog (Engineering Notes) page (same locale)
  const blogHref = `/${locale}/blog`;

  // Company facts from siteSettings/global (fall back to i18n-agnostic empty).
  const social = siteSettings?.socialLinks ?? {};
  const socialLinks = [
    {
      key: "github",
      href: social.github,
      label: t("Footer.social.github"),
      Icon: FaGithub,
    },
    {
      key: "linkedin",
      href: social.linkedin,
      label: t("Footer.social.linkedin"),
      Icon: FaLinkedinIn,
    },
    {
      key: "instagram",
      href: social.instagram,
      label: t("Footer.social.instagram"),
      Icon: FaInstagram,
    },
    {
      key: "facebook",
      href: social.facebook,
      label: t("Footer.social.facebook"),
      Icon: FaFacebookF,
    },
    {
      key: "x",
      href: social.x,
      label: t("Footer.social.twitter"),
      Icon: FaXTwitter,
    },
  ];

  /* Hero product window: the newest real project that has a cover image.
     No placeholder art — if no project has media, the window is not rendered. */
  const heroProject = featuredProjects.find((p) => (p.media?.length ?? 0) > 0);
  const heroMedia =
    heroProject?.media.find((m) => m.id === heroProject.coverMediaId) ??
    heroProject?.media[0];
  const heroLang = locale === "ar" ? "ar" : "en";
  /* Fallback for the hero window: the real cover image of the Archai Hub
     project, taken from the live site and committed at
     public/media/archai-hub-cover.jpg. It is his own product UI, not a mock, and
     it is dark like the page so the window reads as part of the site. It exists
     so the hero renders on any environment whose Firestore read returns nothing
     (preview deployments have no server credentials), instead of leaving a blank
     rectangle. Live project media still wins when it is available. */
  const heroWindow =
    heroProject && heroMedia?.url
      ? {
          url: heroMedia.url,
          alt: heroMedia.alt?.[heroLang] || "",
          title: heroProject.title[heroLang],
        }
      : {
          url: "/media/archai-hub-cover.jpg",
          alt: "Archai Hub project and team management dashboard",
          title: "Archai Hub",
        };

  return (
    <main className="foundation-shell">
      {/* â”€â”€ Navbar â”€â”€ */}
      <nav className="topbar" aria-label="Primary navigation">
        <Brand
          locale={locale}
          home={`/${locale}`}
          siteSettings={siteSettings}
        />

        <div className="nav-links">
          <a href="#services">{t("Navbar.links.services")}</a>
          <a href="#industries">{t("Navbar.links.industries")}</a>
          <a href="#projects">{t("Navbar.links.projects")}</a>
          <a href="#process">{t("Navbar.links.engineering")}</a>
          <a href={`/${locale}/about`}>{t("Navbar.links.about")}</a>
          <a href="#why-archai">{t("Navbar.links.company")}</a>
          <a href="#contact">{t("Navbar.links.contact")}</a>
        </div>

        {/* â”€â”€ Locale switcher + Theme toggle group â”€â”€ */}
        <div className="nav-controls">
          <div className="locale-switcher">
            <a
              href={enHref}
              className={`locale-link${locale === "en" ? " active" : ""}`}
              aria-label="English"
              data-locale="en"
            >
              EN
            </a>
            <span className="locale-divider">/</span>
            <a
              href={arHref}
              className={`locale-link${locale === "ar" ? " active" : ""}`}
              aria-label="العربية"
              data-locale="ar"
            >
              AR
            </a>
          </div>

          <button
            className="theme-toggle"
            aria-label={t("Navbar.themeLabel")}
            onClick={toggleTheme}
          >
            {/* Moon icon (visible in light mode / when resolved is light) */}
            <svg
              className={`theme-icon theme-icon-light${resolvedTheme === "light" ? " active" : ""}`}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            {/* Moon icon (visible in dark mode) */}
            <svg
              className={`theme-icon theme-icon-dark${resolvedTheme === "dark" ? " active" : ""}`}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>

          <MobileMenu siteSettings={siteSettings} />
        </div>

        <a className="nav-action" href={getProjectCtaUrl(siteSettings, locale)}>
          {t("Navbar.cta")} <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* â”€â”€ Hero â”€â”€ */}
      <section className="hero hero-plain" id="hero">
        <Reveal delay={0}>
          <h1 className="hero-line">{t("Hero.oneLiner")}</h1>
        </Reveal>
        <Reveal delay={90}>
          <div className="hero-actions">
            <a
              className="button-primary"
              href={getProjectCtaUrl(siteSettings, locale)}
            >
              {t("Hero.primaryCta")} <ArrowUpRight size={16} />
            </a>
            <a className="button-secondary" href={servicesHref}>
              {t("Hero.secondaryCta")} <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        {heroWindow ? (
          <Reveal delay={180}>
            <figure className="hero-window">
              <div className="hero-window-bar" aria-hidden="true">
                <span className="hero-window-dot" />
                <span className="hero-window-dot" />
                <span className="hero-window-dot" />
                <span className="hero-window-title">{heroWindow.title}</span>
              </div>
              <div className="hero-window-shot">
                <Image
                  src={heroWindow.url}
                  alt={heroWindow.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 1180px"
                  quality={82}
                  priority
                  className="hero-window-image"
                />
              </div>
            </figure>
          </Reveal>
        ) : null}
      </section>

      {/* â”€â”€ Services â”€â”€ */}
      <section className="services" id="services">
        <Reveal className="services-intro">
          <Eyebrow label={t("Services.eyebrow")} />
          <h2>
            {t("Services.title.line1")}
            <br />
            {t("Services.title.line2")}
          </h2>
          <p>{t("Services.description")}</p>
        </Reveal>
        <div className="services-grid">
          <Reveal delay={0}>
            <article className="service-card">
              <div className="service-icon">
                <AppIcon icon={Code2} size="xl" />
              </div>
              <h3>{t("Services.cards.software.title")}</h3>
              <p>{t("Services.cards.software.description")}</p>
              <div className="service-tags">
                <span>{t("Services.cards.software.tags.0")}</span>
                <span>{t("Services.cards.software.tags.1")}</span>
                <span>{t("Services.cards.software.tags.2")}</span>
              </div>
              <a className="service-link" href={servicesAnchor("software")}>
                {t("Services.cards.software.link")} <ArrowUpRight size={14} />
              </a>
            </article>
          </Reveal>
          <Reveal delay={90}>
            <article className="service-card">
              <div className="service-icon">
                <AppIcon icon={Microchip} size="xl" />
              </div>
              <h3>{t("Services.cards.embedded.title")}</h3>
              <p>{t("Services.cards.embedded.description")}</p>
              <div className="service-tags">
                <span>{t("Services.cards.embedded.tags.0")}</span>
                <span>{t("Services.cards.embedded.tags.1")}</span>
                <span>{t("Services.cards.embedded.tags.2")}</span>
              </div>
              <a className="service-link" href={servicesAnchor("embedded")}>
                {t("Services.cards.embedded.link")} <ArrowUpRight size={14} />
              </a>
            </article>
          </Reveal>
          <Reveal delay={180}>
            <article className="service-card">
              <div className="service-icon">
                <AppIcon icon={Brain} size="xl" />
              </div>
              <h3>{t("Services.cards.ai.title")}</h3>
              <p>{t("Services.cards.ai.description")}</p>
              <div className="service-tags">
                <span>{t("Services.cards.ai.tags.0")}</span>
                <span>{t("Services.cards.ai.tags.1")}</span>
                <span>{t("Services.cards.ai.tags.2")}</span>
              </div>
              <a className="service-link" href={servicesAnchor("ai")}>
                {t("Services.cards.ai.link")} <ArrowUpRight size={14} />
              </a>
            </article>
          </Reveal>
        </div>
      </section>

      <HardwareLineup locale={locale} />

      <PartsPanel locale={locale} />


      {/* â”€â”€ Industries â”€â”€ */}
      <section className="industries" id="industries">
        <Reveal className="industries-intro">
          <Eyebrow label={t("Industries.eyebrow")} />
          <h2>
            {t("Industries.title.line1")}
            <br />
            {t("Industries.title.line2")}
          </h2>
          <p>{t("Industries.description")}</p>
        </Reveal>
        <div className="industries-grid">
          <Reveal delay={0}>
            <article className="industry-card">
              <div className="industry-icon">
                <AppIcon icon={Orbit} size="xl" />
              </div>
              <h3>{t("Industries.cards.aerospace.title")}</h3>
              <p>{t("Industries.cards.aerospace.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={90}>
            <article className="industry-card">
              <div className="industry-icon">
                <AppIcon icon={Factory} size="xl" />
              </div>
              <h3>{t("Industries.cards.manufacturing.title")}</h3>
              <p>{t("Industries.cards.manufacturing.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={180}>
            <article className="industry-card">
              <div className="industry-icon">
                <AppIcon icon={HeartPulse} size="xl" />
              </div>
              <h3>{t("Industries.cards.healthcare.title")}</h3>
              <p>{t("Industries.cards.healthcare.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={270}>
            <article className="industry-card">
              <div className="industry-icon">
                <AppIcon icon={Zap} size="xl" />
              </div>
              <h3>{t("Industries.cards.energy.title")}</h3>
              <p>{t("Industries.cards.energy.description")}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* â”€â”€ Engineering Process â”€â”€ */}
      <section className="process-section" id="process">
        <Reveal className="process-intro">
          <Eyebrow label={t("Process.eyebrow")} />
          <h2>
            {t("Process.title.line1")}
            <br />
            {t("Process.title.line2")}
          </h2>
          <p>{t("Process.description")}</p>
        </Reveal>
        <div className="process-timeline">
          <div className="process-connector" aria-hidden="true" />
          <Reveal delay={0}>
            <article className="process-step">
              <div className="process-number" aria-hidden="true">
                01
              </div>
              <div className="process-icon">
                <AppIcon icon={Telescope} size="xl" />
              </div>
              <h3>{t("Process.steps.discovery.title")}</h3>
              <p>{t("Process.steps.discovery.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="process-step">
              <div className="process-number" aria-hidden="true">
                02
              </div>
              <div className="process-icon">
                <AppIcon icon={DraftingCompass} size="xl" />
              </div>
              <h3>{t("Process.steps.architecture.title")}</h3>
              <p>{t("Process.steps.architecture.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="process-step">
              <div className="process-number" aria-hidden="true">
                03
              </div>
              <div className="process-icon">
                <AppIcon icon={Wrench} size="xl" />
              </div>
              <h3>{t("Process.steps.engineering.title")}</h3>
              <p>{t("Process.steps.engineering.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={240}>
            <article className="process-step">
              <div className="process-number" aria-hidden="true">
                04
              </div>
              <div className="process-icon">
                <AppIcon icon={CircleCheckBig} size="xl" />
              </div>
              <h3>{t("Process.steps.validation.title")}</h3>
              <p>{t("Process.steps.validation.description")}</p>
            </article>
          </Reveal>
          <Reveal delay={320}>
            <article className="process-step">
              <div className="process-number" aria-hidden="true">
                05
              </div>
              <div className="process-icon">
                <AppIcon icon={Rocket} size="xl" />
              </div>
              <h3>{t("Process.steps.deployment.title")}</h3>
              <p>{t("Process.steps.deployment.description")}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* â”€â”€ Featured Projects (hidden entirely while empty) â”€â”€ */}
      {featuredProjects.length > 0 && (
        <section className="projects-section" id="projects">
          <Reveal className="projects-intro">
            <div className="projects-intro-head">
              <Eyebrow label={t("Projects.eyebrow")} />
              <h2>
                {t("Projects.title.line1")}
                <br />
                {t("Projects.title.line2")}
              </h2>
            </div>
            <p>{t("Projects.description")}</p>
          </Reveal>
          <div className="projects-grid">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 90}>
                <FeaturedProjectCard
                  project={project}
                  locale={locale}
                  index={index}
                  ctaLabel={t("Projects.cta")}
                />
              </Reveal>
            ))}
          </div>
          <div className="flex justify-center pt-2">
            <a className="button-secondary" href={`/${locale}/portfolio`}>
              {t("Projects.viewAll")} <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      )}

      {/* â”€â”€ Technologies â”€â”€ */}
      <section className="technologies-section" id="technologies">
        <Reveal className="technologies-intro">
          <Eyebrow label={t("Technologies.eyebrow")} />
          <h2>
            {t("Technologies.title.line1")}
            <br />
            <em>{t("Technologies.title.line2")}</em>
          </h2>
          <p>{t("Technologies.description")}</p>
        </Reveal>
        <div className="technologies-grid">
          {techCategories.map((category, index) => (
            <Reveal key={category.key} delay={index * 70}>
              <TechnologyCategory category={category} t={t} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* â”€â”€ Why PROJEX â”€â”€ */}
      <section className="why-archai-section" id="why-archai">
        <Reveal className="why-archai-intro">
          <Eyebrow label={t("WhyProjex.eyebrow")} />
          <h2>
            {t("WhyProjex.title.line1")}
            <br />
            <em>{t("WhyProjex.title.line2")}</em>
          </h2>
          <p>{t("WhyProjex.description")}</p>
        </Reveal>
        <div className="why-archai-pillars">
          {whyProjexCards.slice(0, 2).map((card, index) => (
            <Reveal key={card.key} delay={index * 90}>
              <WhyProjexCard
                card={card}
                t={t}
                index={index}
                featured
              />
            </Reveal>
          ))}
        </div>
        <div className="why-archai-support">
          {whyProjexCards.slice(2).map((card, index) => (
            <Reveal key={card.key} delay={index * 90}>
              <WhyProjexCard card={card} t={t} index={index + 2} />
            </Reveal>
          ))}
        </div>
      </section>
      {/* Testimonials (hidden entirely while empty) */}
      {featuredTestimonials.length > 0 && (
        <section className="testimonials-section" id="testimonials">
          <Reveal className="testimonials-intro">
            <Eyebrow label={t("Testimonials.eyebrow")} />
            <h2>
              {t("Testimonials.title.line1")}
              <br />
              <em>{t("Testimonials.title.line2")}</em>
            </h2>
            <p>{t("Testimonials.description")}</p>
          </Reveal>
          <div className="testimonials-grid">
            {featuredTestimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 90}>
                <TestimonialCard
                  testimonial={testimonial}
                  locale={locale}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
      {/* FAQ (hidden entirely while empty) */}
      {faqs.length > 0 && (
        <section className="faq-section" id="faq">
          <Reveal className="faq-intro">
            <Eyebrow label={t("Faq.eyebrow")} />
            <h2>
              {t("Faq.title.line1")}
              <br />
              <em>{t("Faq.title.line2")}</em>
            </h2>
            <p>{t("Faq.description")}</p>
          </Reveal>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <Reveal key={faq.id} delay={index * 70}>
                <FaqItem faq={faq} locale={locale} index={index} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- */}
      {/*  11 â€” Contact CTA (centered heading + dual CTA + glow bg)       */}
      {/* ---------------------------------------------------------------- */}
      <section
        className="contact-cta-section"
        id="contact"
        aria-labelledby="contact-cta-title"
      >
        <div className="contact-cta-glow" aria-hidden="true" />
        <Reveal className="contact-cta-intro">
          <Eyebrow label={t("ContactCta.eyebrow")} />
          <h2 id="contact-cta-title">
            {t("ContactCta.title.line1")}
            <br />
            <em>{t("ContactCta.title.line2")}</em>
          </h2>
          <p>{t("ContactCta.description")}</p>
          <div className="contact-cta-actions">
            <a className="button-primary" href={getProjectCtaUrl(siteSettings, locale)}>
              {t("ContactCta.primaryCta")} <ArrowUpRight size={16} />
            </a>
            <a
              className="button-secondary"
              href={getEngineersWhatsAppUrl(siteSettings)}
            >
              {t("ContactCta.secondaryCta")} <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  12 â€” Footer (4 columns + bottom bar, minimal, glass top border) */}
      {/* ---------------------------------------------------------------- */}
      <footer
        className="footer-section"
        id="footer"
        aria-labelledby="footer-tagline"
      >
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-name">
              <FooterBrandLogo siteSettings={siteSettings} />
              <span>
                {siteSettings?.brandName?.[
                  locale === "ar" ? "ar" : "en"
                ]?.trim() ||
                  siteSettings?.companyName ||
                  t("Navbar.brand")}
              </span>
            </div>
            <p className="footer-tagline" id="footer-tagline">
              {t("Footer.tagline")}
            </p>
            <div
              className="footer-social"
              aria-label={t("Footer.social.label")}
            >
              {socialLinks.map(({ key, href, label, Icon }) =>
                href ? (
                  <a
                    key={key}
                    className="footer-social-link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <Icon size={20} />
                  </a>
                ) : null,
              )}
            </div>
          </div>

          <nav
            className="footer-col"
            aria-label={t("Footer.columns.company.heading")}
          >
            <h3 className="footer-heading">
              {t("Footer.columns.company.heading")}
            </h3>
            <ul className="footer-links">
              <li>
                <a href={`/${locale}/about`}>
                  {t("Footer.columns.company.links.about")}
                </a>
              </li>
              <li>
                <a href="#services">
                  {t("Footer.columns.company.links.services")}
                </a>
              </li>
              <li>
                <a href="#industries">
                  {t("Footer.columns.company.links.industries")}
                </a>
              </li>
              <li>
                <a href="#projects">
                  {t("Footer.columns.company.links.projects")}
                </a>
              </li>
              <li>
                <a href="#process">
                  {t("Footer.columns.company.links.process")}
                </a>
              </li>
            </ul>
          </nav>

          <nav
            className="footer-col"
            aria-label={t("Footer.columns.engineering.heading")}
          >
            <h3 className="footer-heading">
              {t("Footer.columns.engineering.heading")}
            </h3>
            <ul className="footer-links">
              <li>
                <a href={servicesAnchor("software")}>
                  {t("Footer.columns.engineering.links.software")}
                </a>
              </li>
              <li>
                <a href={servicesAnchor("embedded")}>
                  {t("Footer.columns.engineering.links.embedded")}
                </a>
              </li>
              <li>
                <a href={servicesAnchor("ai")}>
                  {t("Footer.columns.engineering.links.ai")}
                </a>
              </li>
              <li>
                <a href="#technologies">
                  {t("Footer.columns.engineering.links.technologies")}
                </a>
              </li>
            </ul>
          </nav>

          <nav
            className="footer-col"
            aria-label={t("Footer.columns.resources.heading")}
          >
            <h3 className="footer-heading">
              {t("Footer.columns.resources.heading")}
            </h3>
            <ul className="footer-links">
              <li>
                <a href="#why-archai">
                  {t("Footer.columns.resources.links.whyProjex")}
                </a>
              </li>
              <li>
                <a href="#testimonials">
                  {t("Footer.columns.resources.links.testimonials")}
                </a>
              </li>
              <li>
                <a href="#faq">{t("Footer.columns.resources.links.faq")}</a>
              </li>
              <li>
                <a href={`/${locale}/portfolio`}>
                  {t("Footer.columns.resources.links.portfolio")}
                </a>
              </li>
              <li>
                <a href={blogHref}>
                  {t("Footer.columns.resources.links.blog")}
                </a>
              </li>
              <li>
                <a href="#contact">
                  {t("Footer.columns.resources.links.contact")}
                </a>
              </li>
            </ul>
          </nav>

          <nav
            className="footer-col footer-col-contact"
            aria-label={t("Footer.columns.contact.heading")}
          >
            <h3 className="footer-heading">
              {t("Footer.columns.contact.heading")}
            </h3>
            <p className="footer-contact-prompt">
              {t("Footer.columns.contact.prompt")}
            </p>
            <ul className="footer-contact-list">
              <li>
                <a href={`tel:+${getCompanyPhoneDigits(siteSettings)}`}>
                  {getCompanyPhoneDisplay(siteSettings)}
                </a>
              </li>
              <li>
                <a href={`mailto:${getCompanyEmail(siteSettings)}`}>
                  {getCompanyEmail(siteSettings)}
                </a>
              </li>
              <li>
                {siteSettings?.address?.[locale === "ar" ? "ar" : "en"]?.trim() ||
                  t("Footer.columns.contact.location")}
              </li>
            </ul>
            <a
              className="footer-contact-cta"
              href={getProjectCtaUrl(siteSettings, locale)}
            >
              {t("Footer.columns.contact.cta")}
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        <div className="footer-bottom">
          {/* Render-time year: suppress the content check so a cached build
              crossing New Year doesn't log a hydration text mismatch. */}
          <p className="footer-copyright" suppressHydrationWarning>
            {t("Footer.bottomBar.copyright", {
              year: new Date().getFullYear(),
            })}
          </p>
          <div className="footer-legal">
            <a href={`/${locale}/privacy`}>{t("Footer.bottomBar.privacy")}</a>
            <a href={`/${locale}/terms`}>{t("Footer.bottomBar.terms")}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
