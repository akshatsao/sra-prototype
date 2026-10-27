import { createFileRoute, Link } from "@tanstack/react-router";
import aboutImage from "@/assets/about.png";
import personalisationImage from "@/assets/personalisation.png";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/page-hero";
import { company, siteContent } from "@/config/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SRA Gifts & Awards" },
      {
        name: "description",
        content:
          "About SRA Gifts & Awards, a Noida-based supplier of trophies, mementos, corporate gifts and signage, led by Sibi Rajan, CEO.",
      },
      { property: "og:title", content: "About — SRA Gifts & Awards" },
      {
        property: "og:description",
        content:
          "A supplier of trophies, mementos, corporate gifts and signage based in Noida, led by Sibi Rajan, CEO.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { trust, whyUs } = siteContent;

  return (
    <>
      <PageHero
        eyebrow="About SRA"
        title="Awards, Made with Intention."
        subtext="SRA Gifts & Awards supplies trophies, mementos, corporate gifts and signage for businesses, institutions, events and special occasions."
      />

      {/* Intro split */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-md">
              <img
                src={aboutImage}
                alt="An awards atelier workbench with trophies, plaques and engraving tools"
                width={1024}
                height={1152}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="One Address for Every Kind of Recognition."
              subtext="From stage trophies to boardroom gifting and illuminated signage, the collection is built to cover the many ways achievement is celebrated."
            />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal">
              {company.name} is led by {company.contactPerson}, {company.contactPersonRole}, and is
              based in Noida, Uttar Pradesh. Buyers can browse the catalogue, shortlist products and
              request a quotation for exactly what they need — whether that's a handful of mementos
              or a full event's worth of awards.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal">
              Our existing website{" "}
              <a
                href={company.existingWebsite}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-gold-deep underline underline-offset-4"
              >
                {company.existingWebsiteLabel}
              </a>{" "}
              and IndiaMART listing remain active; this site complements them with a closer look at
              the collection.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
              >
                Explore the Collection
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-sm border border-navy/30 px-8 py-3.5 text-sm font-semibold tracking-wide text-navy transition-colors hover:border-gold hover:text-gold-deep"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship strip */}
      <section className="border-y border-border bg-muted/60 py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Craftsmanship"
              title="Details That Show Up Close."
              subtext="Engraved plates, metal work and presentation finishes — ask about the customisation available on the products you shortlist."
            />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal">
              {siteContent.personalisation.body}
            </p>
            <div className="mt-9">
              <Link
                to="/request-quote"
                className="inline-flex items-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
              >
                Request a Custom Quote
              </Link>
            </div>
          </div>
          <Reveal className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-md">
              <img
                src={personalisationImage}
                alt="Precision engraving on a gold plate mounted on a wooden trophy"
                width={1024}
                height={1152}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="The SRA Way" title={whyUs.title} />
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
        </div>
      </section>

      {/* Process */}
      <section className="bg-muted/60 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Working Together" title={trust.title} subtext={trust.subtext} />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trust.processSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 70}>
                <li className="border-t border-gold/50 pt-5">
                  <p className="eyebrow text-gold-deep">Step {i + 1}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
