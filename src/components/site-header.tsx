import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { company, navigation, siteContent } from "@/config/site";

function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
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
      <span
        className={`eyebrow hidden sm:block ${
          inverted ? "text-champagne" : "text-gold-deep"
        }`}
      >
        Gifts &amp; Awards
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement strip */}
      <div className="bg-deep-navy text-ivory">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="eyebrow truncate text-[0.6rem] text-champagne sm:text-[0.65rem]">
            {company.tagline}
          </p>
          <a
            href={company.phoneHref}
            className="shrink-0 text-xs font-semibold tracking-wide text-ivory/90 transition-colors hover:text-gold"
          >
            Enquiries: {company.phone}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <Wordmark />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-semibold tracking-wide text-charcoal transition-colors hover:text-navy data-[status=active]:text-gold-deep"
                activeProps={{ className: "text-gold-deep" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to={siteContent.finalCta.cta.to}
              className="hidden rounded-sm bg-navy px-5 py-2.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep sm:inline-flex"
            >
              Request a Quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-navy lg:hidden"
            >
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                {open ? (
                  <>
                    <line x1="1" y1="1" x2="17" y2="13" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="17" y1="1" x2="1" y2="13" stroke="currentColor" strokeWidth="1.5" />
                  </>
                ) : (
                  <>
                    <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="0" y1="7" x2="18" y2="7" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="0" y1="13" x2="18" y2="13" stroke="currentColor" strokeWidth="1.5" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="border-t border-border bg-ivory px-5 pb-6 pt-2 lg:hidden"
          >
            <ul className="flex flex-col">
              {navigation.map((item) => (
                <li key={item.to} className="border-b border-border/60 last:border-0">
                  <Link
                    to={item.to}
                    className="block py-3.5 font-display text-xl text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to={siteContent.finalCta.cta.to}
              className="mt-5 block rounded-sm bg-navy px-5 py-3 text-center text-sm font-semibold tracking-wide text-ivory"
            >
              Request a Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

export default SiteHeader;
