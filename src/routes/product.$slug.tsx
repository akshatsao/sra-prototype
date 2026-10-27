import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { formatPrice, getCategory, getProduct, relatedProducts, siteContent } from "@/config/site";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) return { meta: [{ title: "Product — SRA Gifts & Awards" }] };
    const category = getCategory(product.category);
    return {
      meta: [
        { title: `${product.name} (${product.code}) — SRA Gifts & Awards` },
        {
          name: "description",
          content: `${product.name}, product code ${product.code}, in ${category?.name}. Indicative price ${formatPrice(product.price)} per ${product.unit}. Request a quote from SRA Gifts & Awards.`,
        },
        { property: "og:title", content: `${product.name} (${product.code}) — SRA Gifts & Awards` },
        {
          property: "og:description",
          content: `${product.name}, product code ${product.code}, in ${category?.name}. Request a quote from SRA Gifts & Awards.`,
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold text-navy">Product not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        That product isn't in the catalogue. Try the full collection.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex rounded-sm bg-navy px-6 py-2.5 text-sm font-semibold text-ivory hover:bg-gold-deep"
      >
        All products
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const category = getCategory(product.category);
  const related = relatedProducts(product);
  const quoteDefaults = `${product.name} (Code: ${product.code})`;

  return (
    <>
      <section className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-gold-deep">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/products" className="hover:text-gold-deep">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              {category && (
                <>
                  <li>
                    <Link
                      to="/products/$category"
                      params={{ category: category.slug }}
                      className="hover:text-gold-deep"
                    >
                      {category.name}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                </>
              )}
              <li className="text-charcoal" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            {/* Image */}
            <div>
              <div className="overflow-hidden rounded-md border border-border bg-card">
                <img
                  src={product.image}
                  alt={`${product.name} — product code ${product.code}`}
                  width={896}
                  height={1152}
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div>
              {category && <p className="eyebrow text-gold-deep">{category.name}</p>}
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-navy sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm font-semibold tracking-[0.2em] text-muted-foreground">
                PRODUCT CODE: {product.code}
              </p>

              <div className="mt-7 border-y border-border py-6">
                <p className="text-sm text-muted-foreground">Indicative price</p>
                <p className="mt-1 font-display text-3xl font-semibold text-navy">
                  {formatPrice(product.price)}
                  <span className="ml-2 text-base font-sans font-medium text-muted-foreground">
                    / {product.unit}
                  </span>
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Prices are indicative and subject to confirmation.
                </p>
              </div>

              {/* Specs */}
              <dl className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-2.5"
                  >
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-navy text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              {product.needsVerification && product.needsVerification.length > 0 && (
                <p
                  role="note"
                  className="mt-6 rounded-sm border border-gold/50 bg-champagne/40 px-4 py-3 text-xs leading-relaxed text-charcoal"
                >
                  <strong className="text-navy">Pending verification:</strong>{" "}
                  {product.needsVerification.join(", ")} — this listing detail needs confirmation
                  from the client before ordering. Mention it in your enquiry and we will confirm.
                </p>
              )}

              <p className="mt-7 text-base leading-relaxed text-charcoal">{product.description}</p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/request-quote"
                  search={{ product: quoteDefaults }}
                  className="inline-flex items-center rounded-sm bg-navy px-9 py-4 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
                >
                  Request a Quote
                </Link>
                <a
                  href="tel:07942955806"
                  className="inline-flex items-center rounded-sm border border-navy/30 px-9 py-4 text-sm font-semibold tracking-wide text-navy transition-colors hover:border-gold hover:text-gold-deep"
                >
                  Call to Enquire
                </a>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Your enquiry will include this product's name and code automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section
          className="border-t border-border bg-muted/60 py-16"
          aria-labelledby="related-title"
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <h2
              id="related-title"
              className="font-display text-2xl font-semibold text-navy sm:text-3xl"
            >
              More from {category?.name}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 60}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
            <div className="mt-10">
              <Link
                to="/products/$category"
                params={{ category: product.category }}
                className="text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-deep"
              >
                View all {category?.name} →
              </Link>
            </div>
            <p className="mt-10 rounded-sm border border-border bg-ivory px-4 py-3 text-xs text-muted-foreground">
              {siteContent.featured.subtext}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
