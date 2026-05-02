

import React, { useState, useEffect, useMemo } from 'react';
import { Product, Testimonial, Page } from '../types';
import ProductCard from '../components/ProductCard';
import ScrollAnimator from '../components/ScrollAnimator';

const dummyTestimonials: Testimonial[] = [
    { id: 1, quote: "This is the future of online retail. The experience is unparalleled.", author: "Jane Doe", title: "Tech Critic"},
    { id: 2, quote: "I've never seen an e-commerce site feel so alive. Absolutely stunning.", author: "John Smith", title: "Fashion Blogger"},
    { id: 3, quote: "The AI recommendations are scarily accurate. It's like it knows my style better than I do.", author: "Alex Ray", title: "UX Designer"},
    { id: 4, quote: "A truly immersive shopping journey. Five stars!", author: "Sarah Lin", title: "Vogue Editor"},
    { id: 5, quote: "The 3D product views are a game-changer. It's like having the store in my room.", author: "Mike Chen", title: "AR Developer"},
    { id: 6, quote: "Sleek, futuristic, and incredibly intuitive. ECHO is setting a new standard.", author: "Emily Ross", title: "Future Today Magazine"},
];

interface HomePageProps {
  products: Product[];
  loading: boolean;
  navigateTo: (page: Page, context?: { productId?: number; category?: string }) => void;
}

interface SlideDataItem {
    id: number;
    title: string;
    subtitle: string;
    imageUrl?: string;
    useProductImage?: boolean;
}

const HeroSlider: React.FC<{ products: Product[]; navigateTo: (page: Page, context?: { productId?: number }) => void; }> = ({ products, navigateTo }) => {
    const heroSlides = useMemo(() => {
        if (!products || products.length === 0) return [];
        
        const slideData: SlideDataItem[] = [
            { 
                id: 35, 
                title: "Iconic Style, Reimagined", 
                subtitle: "Explore timeless design with our latest sunglasses.",
                imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            },
            { id: 5, title: "Unleash Peak Performance", subtitle: "Cutting-edge laptops for work and play.", useProductImage: true },
            { id: 2, title: "Connect to the Future", subtitle: "Discover the next generation of smartphones.", useProductImage: true },
        ];

        return slideData.map(data => {
            const product = products.find(p => p.id === data.id);
            if (!product) return null;
            
            const image = data.useProductImage 
                ? (product.images[0] || product.thumbnail)
                : data.imageUrl;
            
            return { ...data, product, image };
        }).filter((p): p is (SlideDataItem & { product: Product, image: string }) => p !== null && typeof p.image === 'string');

    }, [products]);

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (heroSlides.length === 0) return;
        const timer = setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearTimeout(timer);
    }, [currentSlide, heroSlides.length]);

    if (heroSlides.length === 0) {
        return <div className="h-[60vh] md:h-screen flex items-center justify-center -mt-24"></div>;
    }

    return (
        <section className="relative h-[60vh] md:h-screen w-full -mt-24 overflow-hidden bg-slate-900">
            {heroSlides.map((slide, index) => (
                <div
                    key={slide.product.id}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    style={{ animation: index === currentSlide ? 'kenburns 10s ease-out forwards' : 'none' }}
                >
                    <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                </div>
            ))}

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
                <div className="relative w-full max-w-4xl h-48 flex items-center justify-center">
                    {heroSlides.map((slide, index) => (
                         <div key={slide.product.id} className={`transition-all duration-700 ease-in-out absolute w-full left-0 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0' } ${index < currentSlide ? '-translate-y-10' : 'translate-y-10'}`}>
                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-4">{slide.title}</h1>
                            <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-8">{slide.subtitle}</p>
                            <button
                                onClick={() => navigateTo('Product', { productId: slide.product.id })}
                                className="bg-blue-500 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/30 transform hover:scale-105"
                            >
                                Discover Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                {heroSlides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-blue-500 scale-125' : 'bg-white/50 hover:bg-white'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
            <style>{`
                @keyframes kenburns {
                    0% {
                        transform: scale(1.1);
                    }
                    100% {
                        transform: scale(1);
                    }
                }
            `}</style>
        </section>
    );
};


const FeaturedProductsSection: React.FC<{
    products: Product[];
    loading: boolean;
    onViewDetails: (product: Product) => void;
}> = ({ products, loading, onViewDetails }) => {
    return (
        <section className="container mx-auto px-6 pt-12 pb-24">
            <ScrollAnimator>
                <h2 className="text-4xl font-bold text-center mb-12">New Arrivals in Motion</h2>
            </ScrollAnimator>
            {loading ? (
                <div className="text-center">Loading futuristic gear...</div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-8">
                    {products.map((product, index) => (
                        <ScrollAnimator key={product.id} style={{ transitionDelay: `${index * 100}ms` }}>
                            <ProductCard product={product} onViewDetails={onViewDetails} />
                        </ScrollAnimator>
                    ))}
                </div>
            )}
        </section>
    );
};

const TestimonialsSection: React.FC = () => {
    const extendedTestimonials = [...dummyTestimonials, ...dummyTestimonials];

    return (
        <section className="py-24 overflow-x-hidden">
            <div className="container mx-auto px-6 text-center">
                <ScrollAnimator>
                    <h2 className="text-4xl font-bold mb-4">From Our Community</h2>
                    <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
                        Hear from innovators and trendsetters who are shaping the future with us.
                    </p>
                </ScrollAnimator>
            </div>
            
            <ScrollAnimator>
                <div 
                    className="relative w-full"
                    style={{
                        maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
                    }}
                >
                    <div className="flex w-max animate-marquee-slow">
                        {extendedTestimonials.map((testimonial, index) => (
                            <div key={`row1-${index}`} className="flex-shrink-0 w-80 sm:w-96 mx-4">
                                <div className="p-8 h-full bg-white/5 border border-white/10 rounded-2xl shadow-lg flex flex-col justify-between">
                                    <p className="text-md italic text-gray-300 mb-4">"{testimonial.quote}"</p>
                                    <div>
                                      <p className="font-bold text-white">{testimonial.author}</p>
                                      <p className="text-sm text-blue-400">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollAnimator>
            
            <ScrollAnimator style={{ transitionDelay: `200ms` }}>
                <div 
                    className="relative w-full mt-8"
                    style={{
                        maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
                    }}
                >
                     <div className="flex w-max animate-marquee-medium" style={{ animationDirection: 'reverse' }}>
                        {extendedTestimonials.map((testimonial, index) => (
                             <div key={`row2-${index}`} className="flex-shrink-0 w-80 sm:w-96 mx-4">
                                <div className="p-8 h-full bg-white/5 border border-white/10 rounded-2xl shadow-lg flex flex-col justify-between">
                                    <p className="text-md italic text-gray-300 mb-4">"{testimonial.quote}"</p>
                                    <div>
                                      <p className="font-bold text-white">{testimonial.author}</p>
                                      <p className="text-sm text-blue-400">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollAnimator>
            
            <style>{`
                @keyframes marquee {
                    from { transform: translateX(0%); }
                    to { transform: translateX(-50%); }
                }
                .animate-marquee-slow {
                    animation: marquee 80s linear infinite;
                }
                .animate-marquee-medium {
                    animation: marquee 60s linear infinite;
                }
            `}</style>
        </section>
    );
};


const HomePage: React.FC<HomePageProps> = ({ products, loading, navigateTo }) => {

    const handleViewDetails = (product: Product) => {
        navigateTo('Product', { productId: product.id });
    };

    return (
        <div>
            <HeroSlider products={products} navigateTo={navigateTo} />
            <FeaturedProductsSection
                products={products.slice(0, 12)}
                loading={loading}
                onViewDetails={handleViewDetails}
            />
            <TestimonialsSection />
        </div>
    );
};

export default HomePage;
