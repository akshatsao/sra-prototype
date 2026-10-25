import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtext?: string;
  cta?: { label: string; to: string };
}

/** Shared editorial page header for inner pages. */
export function PageHero({ eyebrow, title, subtext, cta }: PageHeroProps) {
  return (
    <section className="border-b border-border bg-ivory">
      <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
        <p className="eyebrow animate-fade-up text-gold-deep">{eyebrow}</p>
        <h1 className="animate-fade-up mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] text-navy sm:text-5xl">
          {title}
        </h1>
        {subtext && (
          <p className="animate-fade-up mt-5 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
            {subtext}
          </p>
        )}
        {cta && (
          <div className="animate-fade-up mt-8">
            <Link
              to={cta.to}
              className="inline-flex items-center rounded-sm bg-navy px-7 py-3 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
            >
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtext?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtext,
  tone = "light",
  align = "left",
  children,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className={`eyebrow ${dark ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-3 font-display text-3xl font-semibold leading-[1.12] sm:text-4xl ${
          dark ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtext && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-ivory/70" : "text-charcoal"}`}>
          {subtext}
        </p>
      )}
      {children}
    </div>
  );
}

export default PageHero;
