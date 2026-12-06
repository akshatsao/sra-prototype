import { formatPrice, getCategory, type Product } from "@/config/site";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  return (
    <article className="product-card group overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-[0_16px_40px_-20px_oklch(0.223_0.049_265.5_/_35%)]">
      <div className="overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={`${product.name} — ${product.code}`}
          width={896}
          height={1152}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5">
        {category && <p className="eyebrow text-[0.6rem] text-gold-deep">{category.name}</p>}
        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-navy">
          {product.name}
        </h3>
        <p className="mt-0.5 text-xs font-medium tracking-widest text-muted-foreground">
          {product.code}
        </p>
        <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
          <p className="text-sm font-semibold text-navy">
            {formatPrice(product.price)}
            <span className="ml-1 text-xs font-normal text-muted-foreground">/ {product.unit}</span>
          </p>
          <a
            href="#quote"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("quote-product", {
                  detail: {
                    category: category?.name ?? "",
                    product: `${product.name} (Code: ${product.code})`,
                  },
                }),
              )
            }
            className="text-xs font-semibold text-gold-deep transition-transform group-hover:translate-x-0.5"
          >
            Request a Quote →
          </a>
        </div>
      </div>
    </article>
  );
}
