import { createFileRoute, Link } from "@tanstack/react-router";
import corporateImage from "@/assets/corporate.png";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { QuoteForm } from "@/components/quote-form";
import { company, siteContent } from "@/config/site";

export const Route = createFileRoute("/corporate-solutions")({
  head: () => ({
    meta: [
      { title: "Corporate Solutions — SRA Gifts & Awards" },
      {
        name: "description",
        content:
          "Awards, gifting and signage programmes for organisations: employee recognition, corporate gift sets, school and sports trophies, and business signage from SRA Gifts & Awards.",
      },
      { property: "og:title", content: "Corporate Solutions — SRA Gifts & Awards" },
      {
        property: "og:description",
        content:
          "Employee recognition, corporate gifting, event trophies and business signage — shaped around your requirement.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CorporateSolutions,
});

function CorporateSolutions() {
  const { corporate, whyUs } = siteContent;

  return (
    <>
      <PageHero
        eyebrow="Corporate Solutions"
        title={corporate.title}
        subtext={corporate.subtext}
        cta={{ label: "Discuss Your Requirements", to: "/contact" }}
      />

      {/* Use cases */}
      <section className="bg-navy py-20 text-ivory sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <Reveal>
              <div className="overflow-hidden rounded-md">
                <img
                  src={corporateImage}
                  alt="Gold and crystal trophies displayed on a navy-draped table at a formal corporate event"
                  width={1024}
                  height={1152}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
            <div>
              <ul className="grid gap-px overflow-hidden rounded-md border border-ivory/10 bg-ivory/10 sm:grid-cols-2">
                {corporate.useCases.map((useCase, i) => (
                  <li key={useCase.title} className="bg-navy p-7">
                    <p className="font-display text-3xl font-semibold text-gold" aria-hidden="true">
                      0{i + 1}
                    </p>
                    <h2 className="mt-3 font-display text-lg font-semibold leading-snug">
                      {useCase.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/70">{useCase.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-ivory/70">
                {corporate.enquiryNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="border-y border-border bg-ivory py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <p className="eyebrow text-gold-deep">Why SRA</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-[1.12] text-navy sm:text-4xl">
            {whyUs.title}
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.points.map((point, i) => (
              <div key={point.title} className="bg-ivory p-7">
                <p className="font-display text-3xl font-semibold text-gold" aria-hidden="true">
                  0{i + 1}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{point.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/products"
              className="inline-flex items-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="bg-ivory py-16 sm:py-20" aria-labelledby="corp-enquiry-title">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-md border border-border bg-card p-6 sm:p-10">
            <h2 id="corp-enquiry-title" className="font-display text-2xl font-semibold text-navy">
              Start the conversation
            </h2>
            <p className="mt-2 mb-8 text-sm text-muted-foreground">
              Tell us the occasion, the products you're considering and your
              quantities — we'll respond with product-specific options.
            </p>
            <QuoteForm
              defaults={{ submitLabel: "Send Enquiry" }}
              compact
            />
          </div>
          <aside className="rounded-md border border-border bg-muted/60 p-7">
            <h2 className="eyebrow text-gold-deep">Your contact</h2>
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
            <p className="mt-6 text-sm leading-relaxed text-charcoal">
              {company.name} also operates its existing website{" "}
              <a
                href={company.existingWebsite}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-gold-deep underline underline-offset-4"
              >
                {company.existingWebsiteLabel}
              </a>{" "}
              and an IndiaMART listing.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
