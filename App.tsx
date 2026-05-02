
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import DealsPage from './pages/DealsPage';
import ContactPage from './pages/ContactPage';
import CategoriesPage from './pages/CategoriesPage';
import ProductPage from './pages/ProductPage';
import { Page, Theme, Product } from './types';
import { CartProvider } from './contexts/CartContext';
import { RecentlyViewedProvider } from './contexts/RecentlyViewedContext';
import { NotificationProvider } from './contexts/NotificationContext';
import NotificationContainer from './components/NotificationContainer';

interface ProductApiResponse {
    products: Product[];
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<{ page: Page; context?: { productId?: number; category?: string } }>({ page: 'Home' });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-[#0F172A]', 'text-white');
      document.body.classList.remove('bg-[#F9FAFB]', 'text-black');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('bg-[#F9FAFB]', 'text-black');
      document.body.classList.remove('bg-[#0F172A]', 'text-white');
    }
  }, [theme]);
  
  useEffect(() => {
    const fetchAllProducts = async () => {
        try {
            const response = await fetch('https://dummyjson.com/products?limit=100');
            if (!response.ok) throw new Error('Network response was not ok');
            const data: ProductApiResponse = await response.json();
            setAllProducts(data.products);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };
    fetchAllProducts();
  }, []);

  const navigateTo = (page: Page, context?: { productId?: number; category?: string }) => {
    setCurrentView({ page, context });
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentView.page) {
      case 'Home':
        return <HomePage products={allProducts} loading={loading} navigateTo={navigateTo} />;
      case 'Shop':
        return <ShopPage products={allProducts} loading={loading} navigateTo={navigateTo} initialCategory={currentView.context?.category} />;
      case 'Deals':
        return <DealsPage products={allProducts} loading={loading} navigateTo={navigateTo} />;
      case 'Categories':
        return <CategoriesPage products={allProducts} loading={loading} navigateTo={navigateTo} />;
      case 'Contact':
        return <ContactPage />;
      case 'Product':
        const product = allProducts.find(p => p.id === currentView.context?.productId);
        if (loading) return <div className="text-center py-20">Loading Product...</div>;
        if (product) {
            return <ProductPage product={product} allProducts={allProducts} onSelectProduct={(id) => navigateTo('Product', { productId: id })} />;
        }
        return <div className="text-center py-20">Product not found.</div>;
      default:
        return <HomePage products={allProducts} loading={loading} navigateTo={navigateTo} />;
    }
  };

  return (
    <NotificationProvider>
      <CartProvider>
        <RecentlyViewedProvider>
          <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'dark bg-[#0F172A]' : 'bg-[#F9FAFB]'}`}>
            <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
              <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/30 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
              <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
              <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/30 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
            </div>
            <style>{`
              .animate-blob {
                animation: blob 7s infinite;
              }
              @keyframes blob {
                0% { transform: translate(0px, 0px) scale(1); }
                33% { transform: translate(30px, -50px) scale(1.1); }
                66% { transform: translate(-20px, 20px) scale(0.9); }
                100% { transform: translate(0px, 0px) scale(1); }
              }
              .animation-delay-2000 { animation-delay: 2s; }
              .animation-delay-4000 { animation-delay: 4s; }

              .page-transition-container {
                animation: pageFadeIn 0.5s ease-in-out;
              }

              @keyframes pageFadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
              }

              .scroll-anim {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease-out, transform 0.6s ease-out;
              }
              .scroll-anim.is-visible {
                  opacity: 1;
                  transform: translateY(0);
              }
            `}</style>
            
            <Header navigateTo={navigateTo} theme={theme} setTheme={setTheme} currentPage={currentView.page} allProducts={allProducts} />
            <main className="pt-24">
              <div key={`${currentView.page}-${currentView.context?.productId || ''}-${currentView.context?.category || ''}`} className="page-transition-container">
                {renderPage()}
              </div>
            </main>
            <Footer />
            <NotificationContainer />
          </div>
        </RecentlyViewedProvider>
      </CartProvider>
    </NotificationProvider>
  );
};

export default App;