import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero.png";
import personalisationImage from "@/assets/personalisation.png";
import corporateImage from "@/assets/corporate.png";
import aboutImage from "@/assets/about.png";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/page-hero";
import { categories, featuredProducts, siteContent, company } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "SRA Gifts & Awards — Trophies, Mementos, Corporate Gifts & Signage",
      },
      {
        name: "description",
        content:
          "Celebrate achievements. Explore trophies, personalised mementos, corporate gifts and signage from SRA Gifts & Awards — and request a bulk quote.",
      },
      { property: "og:title", content: "SRA Gifts & Awards — Celebrate Achievements." },
      {
        property: "og:description",
        content:
          "Trophies, personalised mementos, corporate gifts and signage for businesses, institutions, events and special occasions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/* ------------------------------- Hero ------------------------------- */

function Hero() {
  const { hero } = siteContent;
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-navy lg:block" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-0 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div className="relative z-10 lg:pr-14">
          <p className="eyebrow animate-fade-up text-gold-deep">{hero.eyebrow}</p>
          <h1 className="animate-fade-up mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] text-navy sm:text-6xl lg:text-[4.2rem]">
            {hero.headlineLines[0]}
            <br />
            <span className="italic text-gold-deep">{hero.headlineLines[1]}</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-charcoal sm:text-lg">
            {hero.subtext}
          </p>
          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-4">
            <Link
              to={hero.primaryCta.to}
              className="inline-flex items-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              to={hero.secondaryCta.to}
              className="inline-flex items-center rounded-sm border border-navy/30 px-8 py-3.5 text-sm font-semibold tracking-wide text-navy transition-colors hover:border-gold hover:text-gold-deep"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
          <p className="animate-fade-up mt-8 text-sm text-muted-foreground">{hero.audienceNote}</p>
          <div
            className="animate-fade-up mt-10 hidden items-center gap-3 lg:flex"
            aria-hidden="true"
          >
            <span className="animate-scroll-cue text-gold-deep">↓</span>
            <span className="eyebrow text-[0.6rem] text-muted-foreground">
              Explore the collections
            </span>
          </div>
        </div>

        {/* Product arrangement */}
        <div className="relative lg:min-h-[640px]">
          <div className="relative lg:absolute lg:inset-y-0 lg:-right-8 lg:w-[115%]">
            <div className="relative overflow-hidden rounded-md bg-card lg:h-full lg:rounded-none lg:rounded-l-md">
              <img
                src={heroImage}
                alt="A curated arrangement of a crystal trophy, wooden award plaque, gift box and metal memento"
                width={1024}
                height={1280}
                fetchPriority="high"
                className="h-auto w-full object-cover lg:h-full lg:w-full"
              />
              <div className="absolute bottom-5 left-5 hidden rounded-sm bg-deep-navy/85 px-5 py-3 text-ivory backdrop-blur-sm sm:block lg:left-8">
                <p className="eyebrow text-[0.6rem] text-champagne">SRA Gifts &amp; Awards</p>
                <p className="mt-1 font-display text-lg italic">{company.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Collections grid --------------------------- */

function Collections() {
  const { collections } = siteContent;
  // Asymmetric editorial grid: wider tiles at positions 0 and 5.
  const spans = ["md:col-span-2 md:row-span-2", "", "", "", "", "md:col-span-2", "", ""];

  return (
    <section className="bg-ivory py-20 sm:py-24" aria-labelledby="collections-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Collections"
          title={collections.title}
          subtext={collections.subtext}
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {categories.slice(0, 8).map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 4) * 60}>
              <Link
                to="/products/$category"
                params={{ category: cat.slug }}
                className={`group relative block h-full min-h-[220px] overflow-hidden rounded-md md:min-h-[240px] ${spans[i]}`}
              >
                <img
                  src={cat.image}
                  alt=""
                  width={896}
                  height={1152}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ivory sm:text-xl">
                    {cat.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ivory/75 sm:text-sm">
                    {cat.tagline}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-gold-deep"
          >
            View the full collection →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Featured ----------------------------- */

function Featured() {
  const { featured } = siteContent;
  return (
    <section
      className="border-y border-border bg-muted/60 py-20 sm:py-24"
      aria-labelledby="featured-title"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="From the Catalogue"
            title={featured.title}
            subtext={featured.subtext}
          />
          <Link
            to="/products"
            className="hidden shrink-0 text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-gold-deep sm:block"
          >
            Browse all products →
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts().map((product, i) => (
            <Reveal key={product.slug} delay={(i % 3) * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Corporate (navy) --------------------------- */

function CorporateSection() {
  const { corporate } = siteContent;
  return (
    <section className="bg-navy py-20 text-ivory sm:py-24" aria-labelledby="corporate-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-md">
              <img
                src={corporateImage}
                alt="A display of gold and crystal trophies on a navy table at a formal corporate event"
                width={1024}
                height={1152}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Corporate Solutions"
              title={corporate.title}
              subtext={corporate.subtext}
              tone="dark"
            />
            <ul className="mt-10 grid gap-px overflow-hidden rounded-md border border-ivory/10 bg-ivory/10 sm:grid-cols-2">
              {corporate.useCases.map((useCase) => (
                <li key={useCase.title} className="bg-navy p-6">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ivory">
                    {useCase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{useCase.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-ivory/70">
              {corporate.enquiryNote}
            </p>
            <div className="mt-8">
              <Link
                to={corporate.cta.to}
                className="inline-flex items-center rounded-sm bg-gold px-8 py-3.5 text-sm font-semibold tracking-wide text-deep-navy transition-colors hover:bg-champagne"
              >
                {corporate.cta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Personalisation split ------------------------- */

function Personalisation() {
  const { personalisation } = siteContent;
  return (
    <section className="bg-ivory py-20 sm:py-24" aria-labelledby="personalisation-title">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-md">
            <img
              src={personalisationImage}
              alt="Precision engraving on a polished gold plate mounted on a wooden trophy"
              width={1024}
              height={1152}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Personalisation"
            title={personalisation.title}
            subtext={personalisation.subtext}
          />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal">
            {personalisation.body}
          </p>
          <div className="mt-9">
            <Link
              to={personalisation.cta.to}
              className="inline-flex items-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
            >
              {personalisation.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Why SRA ------------------------------ */

function WhySra() {
  const { whyUs } = siteContent;
  return (
    <section className="border-y border-border bg-ivory py-20 sm:py-24" aria-labelledby="why-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Why SRA" title={whyUs.title} />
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
  );
}

/* ------------------------------- Trust ------------------------------- */

function Trust() {
  const { trust } = siteContent;
  return (
    <section className="bg-muted/60 py-20 sm:py-24" aria-labelledby="trust-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Working Together" title={trust.title} subtext={trust.subtext} />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 70}>
              <li className="relative border-t border-gold/50 pt-5" key={step.title}>
                <p className="eyebrow text-gold-deep">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------ Final CTA ------------------------------ */

function FinalCta() {
  const { finalCta } = siteContent;
  return (
    <section className="relative overflow-hidden bg-deep-navy py-20 text-center text-ivory sm:py-28">
      <img
        src={aboutImage}
        alt=""
        width={1024}
        height={1152}
        loading="lazy"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-deep-navy/60" />
      <div className="relative mx-auto max-w-2xl px-5 sm:px-8">
        <p className="eyebrow text-gold">Get Started</p>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          {finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory/80">
          {finalCta.text}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to={finalCta.cta.to}
            className="inline-flex items-center rounded-sm bg-gold px-9 py-3.5 text-sm font-semibold tracking-wide text-deep-navy transition-colors hover:bg-champagne"
          >
            {finalCta.cta.label}
          </Link>
          <a
            href={company.phoneHref}
            className="inline-flex items-center rounded-sm border border-ivory/30 px-9 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            Call {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Collections />
      <Featured />
      <CorporateSection />
      <Personalisation />
      <WhySra />
      <Trust />
      <FinalCta />
    </>
  );
}
