import { ProductCard } from '@/components/catalog/ProductCard';
import type { Product } from '@/types/domain';

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-[15px] gap-y-6 sm:gap-x-5 sm:gap-y-7 md:grid-cols-4 md:gap-[18px] lg:gap-[26px]">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
