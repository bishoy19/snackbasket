import type { SortOption } from '@/types/domain';

interface ShopToolbarProps {
  search: string;
  sort: SortOption;
  onSearchChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export function ShopToolbar({
  search,
  sort,
  onSearchChange,
  onSortChange,
}: ShopToolbarProps) {
  return (
    <search className="block items-center justify-between gap-6 border-b border-line pb-[23px] sm:flex">
      <label
        htmlFor="shop-search-input"
        className="flex w-full max-w-[400px] items-center gap-2.5 rounded-[4px] border border-line bg-white px-[15px]"
      >
        <span aria-hidden="true" className="text-[25px]">
          ⌕
        </span>
        <input
          id="shop-search-input"
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search your next favorite"
          aria-label="Search products"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="w-full min-w-0 border-0 bg-transparent py-3 text-[12px] outline-none"
        />
      </label>

      <label
        htmlFor="shop-sort-select"
        className="mt-[15px] flex items-center justify-between gap-3 whitespace-nowrap text-[11px] sm:mt-0 sm:justify-start"
      >
        <span>Sort by</span>
        <select
          id="shop-sort-select"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          className="rounded-[3px] border border-line bg-cream p-2.5 text-[12px] text-ink"
        >
          <option value="popular">Featured</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </label>
    </search>
  );
}
