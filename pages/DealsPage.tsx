
import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { Product, Page } from '../types';
import ScrollAnimator from '../components/ScrollAnimator';

interface DealsPageProps {
  products: Product[];
  loading: boolean;
  navigateTo: (page: Page, context?: { productId?: number; category?: string }) => void;
}

const DealsPage: React.FC<DealsPageProps> = ({ products, loading, navigateTo }) => {
    
    const dealProducts = useMemo(() => {
        return products
            .filter(p => p.discountPercentage >= 15)
            .sort((a, b) => b.discountPercentage - a.discountPercentage);
    }, [products]);

    const handleViewDetails = (product: Product) => {
        navigateTo('Product', { productId: product.id });
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <ScrollAnimator>
                <h1 className="text-5xl font-bold text-center mb-4">Exclusive Deals</h1>
                <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-12">
                    Unbeatable prices on top-tier gear. Explore our curated selection of high-discount items before they're gone.
                </p>
            </ScrollAnimator>

            {loading ? (
                <div className="text-center">Scanning for the best deals...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {dealProducts.map((product, index) => (
                         <ScrollAnimator key={product.id} style={{ transitionDelay: `${(index % 4) * 100}ms` }}>
                            <div className="transition-opacity duration-500">
                                <ProductCard product={product} onViewDetails={handleViewDetails} />
                            </div>
                        </ScrollAnimator>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DealsPage;