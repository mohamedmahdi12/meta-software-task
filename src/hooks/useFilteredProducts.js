import { useMemo } from 'react';

export const ALL_CATEGORY = 'all';

export function useFilteredProducts(products, searchQuery, activeCategory) {
  return useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === ALL_CATEGORY || product.category === activeCategory;

      const matchesSearch =
        query === '' || product.title.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, activeCategory]);
}

export function useCategories(products) {
  return useMemo(() => {
    return [...new Set(products.map((product) => product.category))].sort();
  }, [products]);
}
