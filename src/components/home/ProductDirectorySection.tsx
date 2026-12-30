import Link from "next/link";
import type { Category, Product } from "@/types/database";

interface ProductDirectorySectionProps {
  categories: Category[];
  products: Product[];
}

/**
 * A plain list of every product, grouped by category. It gives each product page a
 * direct link from the homepage, the page Google crawls most, so new product pages are
 * found and crawled sooner. Server-rendered, so the links are in the page's HTML.
 */
/** "Custom Rash Guard — Short and Long Sleeve OEM" -> "Custom Rash Guard" */
function shortName(name: string): string {
  return name.split(" — ")[0].trim();
}

export default function ProductDirectorySection({ categories, products }: ProductDirectorySectionProps) {
  const groups = categories
    .filter((c) => c.is_active)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((category) => ({
      category,
      items: products
        .filter((p) => p.is_active && p.category_id === category.id)
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter((g) => g.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <section className="py-12 sm:py-16" aria-labelledby="product-directory-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <span className="eyebrow mb-3">Full product range</span>
          <h2
            id="product-directory-heading"
            className="text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.03em]"
          >
            Every product we make
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-ink/60 leading-relaxed">
            Each product can be made to your design with your logo, labels and packaging, from 30
            pieces.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-start">
          {groups.map(({ category, items }) => (
            <nav
              key={category.id}
              aria-label={category.name}
              className="rounded-[22px] bg-white border border-line p-5 sm:p-6"
            >
              <h3 className="text-[15px] font-semibold text-ink">
                <Link
                  href={`/products/${category.slug}`}
                  prefetch={false}
                  className="hover:underline underline-offset-4"
                >
                  {category.name}
                </Link>
              </h3>
              <ul className="mt-3 space-y-1.5">
                {items.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${category.slug}/${p.slug}`}
                      prefetch={false}
                      className="text-[13px] text-ink/70 hover:text-ink hover:underline underline-offset-4"
                    >
                      {shortName(p.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </section>
  );
}
