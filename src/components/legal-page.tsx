import { company, legalPages } from "@/config/site";

type LegalPagePath = "/privacy-policy" | "/cookie-policy" | "/terms-and-conditions";

const pages = {
  "/privacy-policy": legalPages.privacy,
  "/cookie-policy": legalPages.cookies,
  "/terms-and-conditions": legalPages.terms,
} satisfies Record<LegalPagePath, (typeof legalPages)[keyof typeof legalPages]>;

export function LegalPage({ path }: { path: string }) {
  const page = pages[path as LegalPagePath];
  if (!page) return null;

  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <a href="/" className="eyebrow text-gold-deep hover:text-navy">
        SRA Gifts &amp; Awards
      </a>
      <p className="eyebrow mt-12 text-gold-deep">Information</p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-navy sm:text-5xl">
        {page.title}
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-charcoal">{page.intro}</p>
      <div className="mt-12 space-y-10">
        {page.sections.map((section) => (
          <section key={section.title} aria-labelledby={`section-${section.title}`}>
            <h2
              id={`section-${section.title}`}
              className="font-display text-2xl font-semibold text-navy"
            >
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-7 text-charcoal sm:text-base">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      {path === "/privacy-policy" && (
        <div className="mt-12 border-t border-border pt-8 text-sm leading-7 text-charcoal">
          <p className="font-semibold text-navy">
            SRA Gifts &amp; Awards · {company.contactPerson}, {company.contactPersonRole}
          </p>
          <address className="mt-2 not-italic">{company.addressLines.join(" ")}</address>
          <a href={company.phoneHref} className="font-semibold text-gold-deep hover:text-navy">
            {company.displayPhone}
          </a>
        </div>
      )}
      <a
        href="/"
        className="mt-12 inline-flex text-sm font-semibold text-gold-deep hover:text-navy"
      >
        ← Return to the home page
      </a>
    </article>
  );
}
