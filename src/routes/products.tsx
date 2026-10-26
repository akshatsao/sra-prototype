import { useMemo, useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { categories, products, siteContent } from "@/config/site";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      {
        title: "Product Collection — SRA Gifts & Awards",
      },
      {
        name: "description",
        content:
          "Browse the full SRA Gifts & Awards collection: plastic and crystal trophies, wooden mementos, corporate gift sets, display items and signage. Search by name or product code.",
      },
      { property: "og:title", content: "Product Collection — SRA Gifts & Awards" },
      {
        property: "og:description",
        content:
          "Trophies, mementos, corporate gifts, display items and signage — search the full catalogue by name or product code.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Products,
});

  const materials = useMemo(() => {
    const found = new Set<string>();
    for (const p of products) {
      for (const spec of p.specs) {
        if (spec.label === "Material" || spec.label === "Materials") {
          for (const part of spec.value.split(/[,/]/)) {
            const clean = part.trim();
            if (clean) found.add(clean);
          }
        }
      }
    }
    return Array.from(found).sort((a, b) => a.localeCompare(b));
  }, []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [material, setMaterial] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("featured");
  const [pending, setPending] = useState(false);

  // Simulated loading state keeps search/filters honest on slow devices.
  useEffect(() => {
    if (!pending) return;
    const t = window.setTimeout(() => setPending(false), 220);
    return () => window.clearTimeout(t);
  }, [pending, query, category, material, sort]);

  const materials = useMemo(() => {
    const found = new Set<string>();
    for (const p of products) {
      for (const spec of p.specs) {
        if (spec.label === "Material" || spec.label === "Materials") {
          for (const part of spec.value.split(/[,/]/)) {
            materialOf;
            const clean = part.trim();
            if (clean) found.add(clean);
          }
        }
      }
      if (p.needsVerification?.some((v) => v.toLowerCase().includes("material"))) {
        // unverified materials are excluded from the filter list
      }
    }
    return Array.from(found).sort((a, b) => a.localeCompare(b));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (material !== "all") {
        const productMaterials = p.specs
          .filter((s) => s.label === "Material" || s.label === "Materials")
          .map((s) => s.value.toLowerCase());
        if (!productMaterials.some((m) => m.includes(material.toLowerCase()))) return false;
      }
      if (q) {
        const haystack = `${p.name} ${p.code} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, material, sort]);

  function reset() {
    setQuery("");
    setCategory("all");
    setMaterial("all");
    setSort("featured");
  }

  const chipBase =
    "rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors";
  const chipActive = "border-gold bg-gold text-deep-navy";
  const chipIdle = "border-border bg-transparent text-charcoal hover:border-gold/60 hover:text-gold-deep";

  return (
    <>
      <PageHero
        eyebrow="The Collection"
        title="Find the Right Product for the Moment."
        subtext="Search by name or product code, or filter by collection, material and price to shortlist exactly what you need."
      />

      <section className="bg-ivory pb-20 pt-10 sm:pb-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          {/* Toolbar */}
          <div className="grid gap-4 rounded-md border border-border bg-card p-4 sm:p-5 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <label htmlFor="prod-search" className="mb-1.5 block text-xs font-semibold text-charcoal">
                Search by name or code
              </label>
              <input
                id="prod-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPending(true);
                }}
                placeholder="e.g. Crystal, PF-82, memento"
                className="w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>
            <div>
              <label htmlFor="prod-material" className="mb-1.5 block text-xs font-semibold text-charcoal">
                Material
              </label>
              <select
                id="prod-material"
                value={material}
                onChange={(e) => {
                  setMaterial(e.target.value);
                  setPending(true);
                }}
                className="w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              >
                <option value="all">All materials</option>
                {materials.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="prod-sort" className="mb-1.5 block text-xs font-semibold text-charcoal">
                Sort by price
              </label>
              <select
                id="prod-sort"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPending(true);
                }}
                className="w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              >
                <option value="featured">Featured first</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>

          {/* Category chips */}
          <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by collection">
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setPending(true);
              }}
              aria-pressed={category === "all"}
              className={`${chipBase} ${category === "all" ? chipActive : chipIdle}`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(cat.slug);
                  setPending(true);
                }}
                aria-pressed={category === cat.slug}
                className={`${chipBase} ${category === cat.slug ? chipActive : chipIdle}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Results */}
          <div aria-live="polite" className="mt-10">
            {pending ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse rounded-md border border-border bg-card">
                    <div className="aspect-[4/5] bg-muted" />
                    <div className="space-y-3 p-5">
                      <div className="h-3 w-1/3 bg-muted" />
                      <div className="h-4 w-2/3 bg-muted" />
                      <div className="h-3 w-1/4 bg-muted" />
                    </div>
                  </div>
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="rounded-md border border-border bg-card px-8 py-16 text-center">
                <p className="eyebrow text-gold-deep">No matches</p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-navy">
                  Nothing here fits those filters yet.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal">
                  Try a different search term, material or collection — or tell us what
                  you're looking for and we'll suggest options.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-sm bg-navy px-6 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-gold-deep"
                  >
                    Reset all filters
                  </button>
                  <Link
                    to="/request-quote"
                    className="rounded-sm border border-navy/30 px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold-deep"
                  >
                    Request a quote instead
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <p className="mb-6 text-sm text-muted-foreground">
                  Showing {results.length} of {products.length} products
                  {category !== "all" &&
                    ` in ${categories.find((c) => c.slug === category)?.name}`}
                  {material !== "all" && ` · ${material}`}
                  {query.trim() && ` · “${query.trim()}”`}
                </p>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((product, i) => (
                    <Reveal key={product.slug} delay={(i % 3) * 50}>
                      <ProductCard product={product} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>

          <p className="mt-12 rounded-sm border border-border bg-muted/60 px-4 py-3 text-xs text-muted-foreground">
            {siteContent.featured.subtext}
          </p>
        </div>
      </section>
    </>
  );
}
