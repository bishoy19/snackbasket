'use client';

import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  filterAndSortProducts,
  parseSortOption,
} from '@/helpers/catalog/catalog.schema';
import { useStore } from '@/hooks/useStore';
import type { CatalogCategory, SortOption } from '@/types/domain';

/** Manages shop catalog filtering, search, and sort state. */
export function useShopCatalog() {
  const { products, mode } = useStore();
  const searchParams = useSearchParams();
  const initialSort = parseSortOption(searchParams.get('sort'));

  const [category, setCategory] = useState<CatalogCategory>('All snacks');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>(initialSort);

  useEffect(() => {
    const sortParam = searchParams.get('sort');
    if (sortParam) {
      setSort(parseSortOption(sortParam));
    }
  }, [searchParams]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, category, search, sort),
    [products, category, search, sort],
  );

  const handleCategoryChange = useCallback((nextCategory: CatalogCategory) => {
    setCategory(nextCategory);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
  }, []);

  const handleSortChange = useCallback((value: string) => {
    setSort(parseSortOption(value));
  }, []);

  const resetFilters = useCallback(() => {
    setSearch('');
    setCategory('All snacks');
  }, []);

  return {
    category,
    search,
    sort,
    mode,
    filteredProducts,
    handleCategoryChange,
    handleSearchChange,
    handleSortChange,
    resetFilters,
  };
}
