'use client';

import { ProductGrid } from '@/components/catalog/ProductGrid';
import { CategoryTabs } from '@/components/shop/CategoryTabs';
import { ShopToolbar } from '@/components/shop/ShopToolbar';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageIntro } from '@/components/ui/PageIntro';
import { useShopCatalog } from '@/hooks/shop/useShopCatalog';

export function ShopView() {
  const {
    category,
    search,
    sort,
    mode,
    filteredProducts,
    handleCategoryChange,
    handleSearchChange,
    handleSortChange,
    resetFilters,
  } = useShopCatalog();

  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="FIND YOUR HAPPY LITTLE HABIT"
        title="The good stuff."
        description="A little crunchy, a little chewy, a whole lot of lovely."
      />

      <ShopToolbar
        search={search}
        sort={sort}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
      />

      <CategoryTabs
        selectedCategory={category}
        onSelectCategory={handleCategoryChange}
      />

      <div className="mb-[25px] text-[11px] text-muted">
        {filteredProducts.length} lovely finds{' '}
        {mode === 'offline' && '· Offline preview, checkout unavailable'}
      </div>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <EmptyState
          title="No snacks found."
          description="Try another search or choose a different category."
          action={
            <button
              type="button"
              onClick={resetFilters}
              className="mt-1 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover"
            >
              Reset filters
            </button>
          }
        />
      )}
    </section>
  );
}
