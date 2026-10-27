import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { categories, getCategory, productsByCategory, siteContent } from "@/config/site";

export const Route = createFileRoute("/products/$category")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Collection";
    return {
      meta: [
        { title: `${name} — SRA Gifts & Awards` },
        {
          name: "description",
          content:
            loaderData?.category.tagline ??
            "Browse trophies, mementos, corporate gifts and signage from SRA Gifts & Awards.",
        },
        { property: "og:title", content: `${name} — SRA Gifts & Awards` },
        {
          property: "og:description",
          content: loaderData?.category.tagline ?? "Browse the SRA Gifts & Awards collection.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold text-navy">Collection not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        That collection doesn't exist. Browse the full catalogue instead.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex rounded-sm bg-navy px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-gold-deep"
      >
        All products
      </Link>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const list = productsByCategory(category.slug);

  return (
    <>
      <PageHero eyebrow="Collection" title={category.name} subtext={category.tagline} />

      <section className="bg-ivory pb-20 pt-10 sm:pb-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <p className="text-sm text-muted-foreground">
            {list.length} {list.length === 1 ? "product" : "products"} ·{" "}
            <Link
              to="/products"
              className="font-semibold text-gold-deep underline underline-offset-4"
            >
              View all collections
            </Link>
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 50}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          {/* Other collections */}
          <div className="mt-16 border-t border-border pt-10">
            <h2 className="eyebrow text-gold-deep">Other collections</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {categories
                .filter((c) => c.slug !== category.slug && c.slug !== "other-products")
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      to="/products/$category"
                      params={{ category: c.slug }}
                      className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:border-gold/60 hover:text-gold-deep"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
            </ul>
            <p className="mt-10 rounded-sm border border-border bg-muted/60 px-4 py-3 text-xs text-muted-foreground">
              {siteContent.featured.subtext}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
