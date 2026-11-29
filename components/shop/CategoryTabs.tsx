import { CATEGORIES } from '@/helpers/catalog/catalog.seed';
import type { CatalogCategory } from '@/types/domain';

interface CategoryTabsProps {
  selectedCategory: CatalogCategory;
  onSelectCategory: (category: CatalogCategory) => void;
}

export function CategoryTabs({
  selectedCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <div
      aria-label="Product categories"
      className="mt-[18px] mb-[17px] flex flex-wrap gap-2 sm:mt-[25px] sm:gap-3"
    >
      {CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelectCategory(category)}
            className={`rounded-[30px] border px-[11px] py-[7px] text-[10px] transition-colors sm:px-[17px] sm:py-[9px] sm:text-[11px] ${
              isSelected
                ? 'border-brand-green bg-brand-green text-white'
                : 'border-line bg-transparent text-ink hover:border-brand-green'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
