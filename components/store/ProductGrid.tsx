import { ProductCard, type ProductCardData } from './ProductCard';

interface Props {
  products: ProductCardData[];
}

export function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-serif text-xl text-[var(--heading)] mb-2">Nothing here yet.</p>
        <p className="font-sans text-[13.5px] text-[var(--text-muted)]">
          Check back soon — more products are on the way.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
      {products.map((product, i) => (
        <ProductCard key={product._id} product={product} priority={i < 4} />
      ))}
    </div>
  );
}
