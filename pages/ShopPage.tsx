
import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { Product, Page } from '../types';
import ScrollAnimator from '../components/ScrollAnimator';

interface ShopPageProps {
  products: Product[];
  loading: boolean;
  navigateTo: (page: Page, context?: { productId?: number; category?: string }) => void;
  initialCategory?: string;
}

const ShopPage: React.FC<ShopPageProps> = ({ products, loading, navigateTo, initialCategory }) => {
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'All');
  const [sortOption, setSortOption] = useState('newest');
  
  useEffect(() => {
    setActiveCategory(initialCategory || 'All');
  }, [initialCategory]);

  const handleViewDetails = (product: Product) => {
    navigateTo('Product', { productId: product.id });
  };

  const categories = useMemo(() => {
    if (loading || products.length === 0) return [];
    return ['All', ...Array.from(new Set(products.map(p => p.category)))];
  }, [products, loading]);

  const sortedAndFilteredProducts = useMemo(() => {
    const filtered = activeCategory === 'All' 
        ? products 
        : products.filter(p => p.category === activeCategory);

    const sorted = [...filtered];

    switch (sortOption) {
        case 'price-asc':
            sorted.sort((a, b) => (a.price * (1 - a.discountPercentage / 100)) - (b.price * (1 - b.discountPercentage / 100)));
            break;
        case 'price-desc':
            sorted.sort((a, b) => (b.price * (1 - b.discountPercentage / 100)) - (a.price * (1 - a.discountPercentage / 100)));
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
        default:
            sorted.sort((a, b) => b.id - a.id);
            break;
    }
    return sorted;
  }, [activeCategory, products, sortOption]);

  const sortOptions = [
    { value: 'newest', label: 'Newest Arrivals' },
    { value: 'rating', label: 'By Rating' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
  ];
  
  return (
    <div className="container mx-auto px-6 py-12">
      <ScrollAnimator>
        <h1 className="text-5xl font-bold text-center mb-8">Our Collection</h1>
      </ScrollAnimator>
      
      {loading ? (
        <div className="text-center">Loading our collection...</div>
      ) : (
        <>
          <ScrollAnimator>
            <div className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap">
              {categories.map(category => (
                <button 
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 m-1 rounded-full text-sm font-semibold transition-all duration-300 border-2 ${
                    activeCategory === category 
                      ? 'bg-blue-500 border-blue-500 text-white' 
                      : 'bg-white/5 border-white/20 hover:border-blue-500 hover:text-blue-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollAnimator>

          <ScrollAnimator>
            <div className="flex justify-end items-center mb-8">
                <div className="relative">
                    <label htmlFor="sort-select" className="sr-only">Sort by</label>
                    <select 
                        id="sort-select"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                        className="bg-slate-900/50 border border-white/20 rounded-lg px-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer pr-8"
                        aria-label="Sort products"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value} className="bg-slate-800 text-white">
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                    </div>
                </div>
            </div>
          </ScrollAnimator>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-8">
            {sortedAndFilteredProducts.map((product, index) => (
              <ScrollAnimator key={product.id} style={{ transitionDelay: `${(index % 6) * 100}ms` }}>
                <div className="transition-opacity duration-500">
                  <ProductCard product={product} onViewDetails={handleViewDetails} />
                </div>
              </ScrollAnimator>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ShopPage;