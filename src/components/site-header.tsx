import { company, siteContent } from "@/config/site";

function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <a
      href="#top"
      className="group inline-flex items-baseline gap-2"
      aria-label={`${company.name} — home`}
    >
      <span
        className={`font-display text-[1.65rem] font-bold leading-none tracking-tight ${
          inverted ? "text-ivory" : "text-navy"
        }`}
      >
        SRA
      </span>
      <span className={`eyebrow hidden sm:block ${inverted ? "text-champagne" : "text-gold-deep"}`}>
        Gifts &amp; Awards
      </span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header id="top" className="sticky top-0 z-50">
      {/* Announcement strip */}
      <div className="border-b border-border bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <Wordmark />

          <div className="flex items-center gap-3">
            <a
              href="#quote"
              className="rounded-sm bg-navy px-5 py-2.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
            >
              {siteContent.finalCta.cta.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
