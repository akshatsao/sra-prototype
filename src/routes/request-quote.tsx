import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { company, siteContent } from "@/config/site";

export const Route = createFileRoute("/request-quote")({
  validateSearch: (search: Record<string, unknown>): { product?: string } => {
    const product = search["product"];
    return typeof product === "string" && product.trim()
      ? { product: product.trim().slice(0, 200) }
      : {};
  },
  head: () => ({
    meta: [
      { title: "Request a Quote — SRA Gifts & Awards" },
      {
        name: "description",
        content:
          "Request a quote for trophies, mementos, corporate gifts, display items and signage from SRA Gifts & Awards. Share quantities, customisation and delivery details.",
      },
      { property: "og:title", content: "Request a Quote — SRA Gifts & Awards" },
      {
        property: "og:description",
        content:
          "Share your quantities, customisation requirements and delivery location — and request a product-specific quotation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RequestQuotePage,
});

function RequestQuotePage() {
  const { product } = Route.useSearch();
  const { personalisation, finalCta } = siteContent;

  return (
    <>
      <PageHero eyebrow="Enquire" title={finalCta.title} subtext={finalCta.text} />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-md border border-border bg-card p-6 sm:p-10">
            {product && (
              <p
                role="note"
                className="mb-6 rounded-sm border border-gold/50 bg-champagne/40 px-4 py-3 text-sm text-charcoal"
              >
                Enquiring about: <strong className="text-navy">{product}</strong>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  This product has been filled in below — adjust it if you need anything else.
                </span>
              </p>
            )}
            <QuoteForm
              defaults={
                product
                  ? { productOrCategory: product, submitLabel: "Send Request" }
                  : { submitLabel: "Send Request" }
              }
            />
          </div>

          {/* Side panel */}
          <aside className="space-y-8">
            <div className="rounded-md border border-border bg-muted/60 p-7">
              <h2 className="eyebrow text-gold-deep">Talk to us directly</h2>
              <p className="mt-4 font-display text-xl font-semibold text-navy">
                {company.contactPerson}
              </p>
              <p className="text-sm text-muted-foreground">{company.contactPersonRole}</p>
              <a
                href={company.phoneHref}
                className="mt-4 inline-flex items-center gap-2 font-display text-2xl font-semibold text-gold-deep"
              >
                {company.phone}
              </a>
              <p className="mt-5 text-sm leading-relaxed text-charcoal">
                {personalisation.body.split(". Share your artwork")[0]}.
              </p>
            </div>

            <div className="rounded-md border border-border bg-card p-7">
              <h2 className="eyebrow text-gold-deep">Good to know</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal">
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 text-gold-deep">
                    ·
                  </span>
                  Mention quantities, branding or engraving needs, and your required-by date for the
                  most accurate quotation.
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 text-gold-deep">
                    ·
                  </span>
                  Prices listed on product pages are indicative and subject to confirmation.
                </li>
                <li className="flex gap-3">
                  <span aria-hidden="true" className="mt-1 text-gold-deep">
                    ·
                  </span>
                  For business enquiries, {company.name} is registered with GSTIN {company.gst}.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
