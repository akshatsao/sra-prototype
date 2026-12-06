import { company } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-deep-navy text-ivory/85">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-bold text-ivory">{company.name}</p>
          <p className="mt-2 text-sm text-ivory/70">{company.tagline}</p>
          <p className="mt-4 text-sm text-ivory/70">
            {company.contactPerson}, {company.contactPersonRole}
          </p>
        </div>
        <div className="text-sm leading-relaxed md:text-right">
          <address className="not-italic">
            {company.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={company.phoneHref}
            className="mt-2 inline-block font-semibold text-ivory hover:text-gold"
          >
            {company.displayPhone}
          </a>
          <p className="mt-2 text-xs text-ivory/50">GSTIN: {company.gst}</p>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-5 py-5 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} {company.name}. Prices indicative and subject to confirmation.
      </div>
    </footer>
  );
}
