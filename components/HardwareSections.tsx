"use client";

/**
 * Hardware sections for the homepage.
 *
 * HardwareLineup — the board line-up: every item photographed at the same
 * scale, named underneath, filterable by category. Modelled on the Arduino
 * product page the user picked.
 *
 * PartsPanel — the parts and specs panel: a numbered index of what goes into a
 * device on one side, the selected part's stack and hand-over on the other,
 * with the spec sheet reachable from the same screen. Modelled on the JLCPCB
 * product page the user picked, without inventing a price or a lead time.
 */

import { useState } from "react";
import { ArrowUpRight, CircuitBoard } from "lucide-react";
import {
  HARDWARE_CATEGORIES,
  HARDWARE_ITEMS,
  HARDWARE_PARTS,
  HW_COPY,
  type HardwareCategory,
} from "@/content/hardware";

type Locale = "en" | "ar";

function pick<T>(pair: { en: T; ar: T }, locale: string): T {
  return locale === "ar" ? pair.ar : pair.en;
}

function Eyebrow({ label }: { label: string }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" /> {label}
    </div>
  );
}

export function HardwareLineup({ locale }: { locale: string }) {
  const L = locale === "ar" ? "ar" : "en";
  const [active, setActive] = useState<"all" | HardwareCategory>("all");
  const copy = HW_COPY.lineup;
  const items = HARDWARE_ITEMS.filter(
    (item) => active === "all" || item.category === active,
  );

  return (
    <section className="hw-lineup" id="hardware">
      <div className="hw-lineup-intro">
        <Eyebrow label={pick(copy.eyebrow, L)} />
        <h2>
          {pick(copy.line1, L)}
          <br />
          {pick(copy.line2, L)}
        </h2>
        <p>{pick(copy.description, L)}</p>
      </div>

      <div className="hw-chips" role="tablist" aria-label={pick(copy.eyebrow, L)}>
        {HARDWARE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active === cat.id}
            className={`hw-chip${active === cat.id ? " is-active" : ""}`}
            onClick={() => setActive(cat.id)}
          >
            {pick(cat.label, L)}
          </button>
        ))}
      </div>

      <div className="hw-rail">
        {items.map((item) => (
          <article className="hw-card" key={item.slug}>
            <div className={`hw-media${item.image ? "" : " is-empty"}`}>
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.imageAlt ? pick(item.imageAlt, L) : pick(item.name, L)}
                  loading="lazy"
                />
              ) : (
                <>
                  <span className="hw-plate-id">{item.code}</span>
                  <CircuitBoard size={34} strokeWidth={1} aria-hidden />
                  <span className="hw-plate-note">{pick(copy.slot, L)}</span>
                </>
              )}
              {item.status ? (
                <span className="hw-tag">{pick(item.status, L)}</span>
              ) : null}
            </div>
            <h3>{pick(item.name, L)}</h3>
            <ul className="hw-specs">
              {item.specs.map((spec) => (
                <li key={spec.en}>{pick(spec, L)}</li>
              ))}
            </ul>
            {item.href ? (
              <a className="hw-link" href={`/${locale}${item.href}`}>
                {pick(copy.cta, L)} <ArrowUpRight size={13} />
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export function PartsPanel({ locale }: { locale: string }) {
  const L = locale === "ar" ? "ar" : "en";
  const copy = HW_COPY.parts;
  const [selected, setSelected] = useState(HARDWARE_PARTS[0].id);
  const part =
    HARDWARE_PARTS.find((p) => p.id === selected) ?? HARDWARE_PARTS[0];

  return (
    <section className="hw-parts" id="parts">
      <div className="hw-parts-intro">
        <Eyebrow label={pick(copy.eyebrow, L)} />
        <h2>
          {pick(copy.line1, L)}
          <br />
          {pick(copy.line2, L)}
        </h2>
        <p>{pick(copy.description, L)}</p>
      </div>

      <div className="hw-parts-body">
        <div className="hw-index" role="tablist" aria-label={pick(copy.eyebrow, L)}>
          {HARDWARE_PARTS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === selected}
              className={`hw-part${p.id === selected ? " is-active" : ""}`}
              onClick={() => setSelected(p.id)}
            >
              <span className="hw-part-num">{p.id}</span>
              <span className="hw-part-text">
                <span className="hw-part-name">{pick(p.name, L)}</span>
                <span className="hw-part-role">{pick(p.role, L)}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="hw-spec">
          <div className="hw-spec-head">
            <span className="hw-spec-num">{part.id}</span>
            <h3>{pick(part.name, L)}</h3>
            <p>{pick(part.role, L)}</p>
          </div>

          <div className="hw-spec-block">
            <span className="hw-spec-label">{pick(copy.stackLabel, L)}</span>
            <ul className="hw-spec-stack">
              {part.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          <div className="hw-spec-block">
            <span className="hw-spec-label">{pick(copy.deliverLabel, L)}</span>
            <p className="hw-spec-deliver">{pick(part.deliver, L)}</p>
          </div>

          <a className="hw-spec-cta" href={`/${locale}/contact`}>
            {pick(copy.cta, L)} <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
