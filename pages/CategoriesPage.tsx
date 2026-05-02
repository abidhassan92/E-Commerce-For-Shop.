
import React, { useMemo } from 'react';
import { Product, Page } from '../types';
import ScrollAnimator from '../components/ScrollAnimator';

interface CategoriesPageProps {
    products: Product[];
    loading: boolean;
    navigateTo: (page: Page, context?: { category?: string }) => void;
}

interface CategoryGroup {
    title: string;
    categories: {
        name: string;
        image: string;
        count: number;
    }[];
}

const getGroupForCategory = (category: string): string => {
    const tech = ["smartphones", "laptops", "automotive", "motorcycle"];
    const lifestyle = ["home-decoration", "furniture", "lighting", "groceries"];
    const fashion = ["tops", "womens-dresses", "womens-shoes", "mens-shirts", "mens-shoes", "mens-watches", "womens-watches", "womens-bags", "womens-jewellery", "sunglasses"];
    const beauty = ["fragrances", "skincare"];

    if (tech.includes(category)) return "Tech & Gadgets";
    if (lifestyle.includes(category)) return "Lifestyle & Home";
    if (fashion.includes(category)) return "Fashion";
    if (beauty.includes(category)) return "Beauty";
    return "Miscellaneous";
};


const CategoriesPage: React.FC<CategoriesPageProps> = ({ products, loading, navigateTo }) => {
    const groupedCategories = useMemo(() => {
        if (loading || !products.length) return [];

        const categoryMap = new Map<string, { name: string; image: string; count: number }>();
        products.forEach(product => {
            if (!categoryMap.has(product.category)) {
                categoryMap.set(product.category, {
                    name: product.category,
                    image: product.thumbnail,
                    count: 0
                });
            }
            const categoryData = categoryMap.get(product.category)!;
            categoryData.count += 1;
        });

        const allCategories = Array.from(categoryMap.values());
        
        const groups: { [key: string]: CategoryGroup } = {
            "Tech & Gadgets": { title: "Tech & Gadgets", categories: [] },
            "Lifestyle & Home": { title: "Lifestyle & Home", categories: [] },
            "Fashion": { title: "Fashion", categories: [] },
            "Beauty": { title: "Beauty", categories: [] },
            "Miscellaneous": { title: "Miscellaneous", categories: [] },
        };

        allCategories.forEach(cat => {
            const groupName = getGroupForCategory(cat.name);
            if (groups[groupName]) {
                groups[groupName].categories.push(cat);
            }
        });

        return Object.values(groups).filter(group => group.categories.length > 0);

    }, [products, loading]);

    const handleCategoryClick = (categoryName: string) => {
        navigateTo('Shop', { category: categoryName });
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <ScrollAnimator>
                <div className="text-center">
                    <p className="text-sm font-bold tracking-widest text-blue-400 uppercase mb-2">Our Collections</p>
                    <h1 className="text-5xl font-bold mb-4">Explore by Category</h1>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-16">
                        Find what you're looking for, from cutting-edge tech to timeless fashion.
                    </p>
                </div>
            </ScrollAnimator>

            {loading ? (
                <div className="text-center">Loading categories...</div>
            ) : (
                <div className="space-y-16">
                    {groupedCategories.map((group, groupIndex) => (
                        <ScrollAnimator key={group.title} style={{ transitionDelay: `${groupIndex * 100}ms` }}>
                            <div>
                                <h2 className="text-3xl font-bold mb-6 capitalize">{group.title}</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                                    {group.categories.map((category) => (
                                        <div 
                                            key={category.name}
                                            onClick={() => handleCategoryClick(category.name)}
                                            className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer border border-white/10 shadow-lg transition-all duration-300 hover:shadow-blue-500/30 hover:border-blue-500/50 hover:-translate-y-2"
                                        >
                                            <img src={category.image} alt={category.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                                            <div className="absolute bottom-0 left-0 p-4 text-white w-full">
                                                <h3 className="text-lg font-bold capitalize truncate">{category.name.replace(/-/g, ' ')}</h3>
                                                <p className="text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">{category.count} products</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollAnimator>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoriesPage;