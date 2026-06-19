import { useState, useCallback } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import CategoryTabs from './components/CategoryTabs/CategoryTabs';
import Card from './components/Card/Card';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';
import { useProducts } from './hooks/useProducts';
import {
  useFilteredProducts,
  useCategories,
  ALL_CATEGORY,
} from './hooks/useFilteredProducts';
import './App.css';

function App() {
  const { products, loading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);

  const categories = useCategories(products);
  const filteredProducts = useFilteredProducts(
    products,
    searchQuery,
    activeCategory
  );

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
  }, []);

  const handleCategoryChange = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Product Store</h1>
      </header>

      <main className="app__main">
        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        {!loading && !error && (
          <CategoryTabs
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        )}

        {loading && <LoadingSpinner />}

        {!loading && error && (
          <p className="app__error">Something went wrong</p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="app__empty">No results found</p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="app__grid">
            {filteredProducts.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
