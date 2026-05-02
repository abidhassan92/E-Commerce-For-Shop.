
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Product, Page } from '../types';
import { SearchIcon, CloseIcon } from './icons';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  navigateTo: (page: Page, productId: number) => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, products, navigateTo }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Auto-focus input when modal opens
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery(''); // Reset query on open
    }
  }, [isOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) {
      return [];
    }

    const lowerCaseQuery = query.toLowerCase();
    
    return products.filter(product => 
      product.title.toLowerCase().includes(lowerCaseQuery) ||
      product.description.toLowerCase().includes(lowerCaseQuery) ||
      product.category.toLowerCase().includes(lowerCaseQuery) ||
      (product.brand && product.brand.toLowerCase().includes(lowerCaseQuery))
    ).slice(0, 10); // Limit results to avoid overwhelming the view
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[110] flex flex-col items-center p-4 pt-20 sm:pt-24"
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="fixed inset-0 bg-slate-900/80 backdrop-blur-lg animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl animate-slide-down">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, brands, or categories..."
            className="w-full pl-14 pr-12 py-4 bg-white/10 border border-white/20 text-white text-lg rounded-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </div>
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            aria-label="Close search"
          >
            <CloseIcon />
          </button>
        </div>

        {query.trim().length > 0 && (
          <div className="mt-4 max-h-[60vh] overflow-y-auto bg-slate-900/80 border border-white/10 rounded-2xl shadow-xl">
            {filteredProducts.length > 0 ? (
              <ul>
                {filteredProducts.map(product => (
                  <li key={product.id}>
                    <button
                      onClick={() => navigateTo('Product', product.id)}
                      className="w-full text-left p-4 flex items-center space-x-4 hover:bg-white/10 transition-colors duration-200"
                    >
                      <img src={product.thumbnail} alt={product.title} className="w-16 h-16 object-cover rounded-md" />
                      <div className="flex-grow">
                        <h3 className="font-semibold text-white">{product.title}</h3>
                        <p className="text-sm text-slate-400">{product.category}</p>
                      </div>
                      <p className="font-semibold text-blue-400">
                        ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-10 text-center text-slate-400">
                <h3 className="text-lg font-semibold">No results found</h3>
                <p>Try searching for something else.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        @keyframes slide-down {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-down {
          animation: slide-down 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default SearchModal;
