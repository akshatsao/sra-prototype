import { Link } from "@tanstack/react-router";
import { company, footerCategories, navigation } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-deep-navy text-ivory/85">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-bold text-ivory">SRA</p>
            <p className="eyebrow mt-1 text-[0.65rem] text-champagne">
              Gifts &amp; Awards
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ivory/70">
              {company.tagline}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ivory/70">
              {company.contactPerson}, {company.contactPersonRole}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="eyebrow text-[0.65rem] text-champagne">Contact</h2>
            <address className="mt-5 not-italic text-sm leading-relaxed text-ivory/70">
              {company.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={company.phoneHref}
              className="mt-4 block text-sm font-semibold text-ivory transition-colors hover:text-gold"
            >
              {company.phone}
            </a>
            <p className="mt-3 text-xs text-ivory/50">
              GSTIN: {company.gst}
            </p>
          </div>

          {/* Pages */}
          <nav aria-label="Footer pages">
            <h2 className="eyebrow text-[0.65rem] text-champagne">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/70 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/request-quote"
                  className="text-ivory/70 transition-colors hover:text-gold"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Footer categories">
            <h2 className="eyebrow text-[0.65rem] text-champagne">Collections</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {footerCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to="/products/$category"
                    params={{ category: cat.slug }}
                    className="text-ivory/70 transition-colors hover:text-gold"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-6 text-xs text-ivory/50">
          <p>
            Prices shown across this site are indicative and subject to
            confirmation.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© {new Date().getFullYear()} {company.name}.</p>
            <a
              href={company.existingWebsite}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-gold"
            >
              Our existing website: {company.existingWebsiteLabel}
            </a>
            <Link to="/contact" className="transition-colors hover:text-gold">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
