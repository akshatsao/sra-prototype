import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { company } from "@/config/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SRA Gifts & Awards" },
      {
        name: "description",
        content:
          "Contact SRA Gifts & Awards in Noida for trophies, mementos, corporate gifts and signage. Speak with Sibi Rajan, CEO, or send an enquiry.",
      },
      { property: "og:title", content: "Contact — SRA Gifts & Awards" },
      {
        property: "og:description",
        content:
          "Reach SRA Gifts & Awards in Noida — speak with Sibi Rajan, CEO, for product enquiries and bulk quotations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Requirement."
        subtext="Call directly, or share your requirement in the form — product ideas, quantities, timelines and delivery location."
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Details */}
          <div className="space-y-8">
            <div className="rounded-md border border-border bg-navy p-8 text-ivory">
              <h2 className="eyebrow text-gold">Direct contact</h2>
              <p className="mt-5 font-display text-2xl font-semibold">{company.contactPerson}</p>
              <p className="text-sm text-ivory/70">{company.contactPersonRole}</p>
              <a
                href={company.phoneHref}
                className="mt-4 inline-flex items-center gap-2 font-display text-2xl font-semibold text-gold transition-colors hover:text-champagne"
              >
                {company.phone}
              </a>
              <address className="mt-6 not-italic text-sm leading-relaxed text-ivory/70">
                {company.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
              <p className="mt-4 text-xs text-ivory/50">GSTIN: {company.gst}</p>
            </div>

            <div className="rounded-md border border-border bg-muted/60 p-7">
              <h2 className="eyebrow text-gold-deep">Also find us at</h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal">
                Our existing website{" "}
                <a
                  href={company.existingWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-gold-deep underline underline-offset-4"
                >
                  {company.existingWebsiteLabel}
                </a>{" "}
                and our IndiaMART marketplace listing remain available — reach us
                through whichever channel suits you.
              </p>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="rounded-md border border-border bg-card p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-navy">
              Send an enquiry
            </h2>
            <p className="mt-2 mb-8 text-sm text-muted-foreground">
              Fill in what you know — we will follow up with product options and
              indicative pricing.
            </p>
            <QuoteForm
              defaults={{ submitLabel: "Send Enquiry" }}
              compact
            />
          </div>
        </div>
      </section>
    </>
  );
}
