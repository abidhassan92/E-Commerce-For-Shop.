
import React, { useState, useEffect, useRef } from 'react';
import { Page, Theme, Product } from '../types';
import { SearchIcon, CartIcon, ProfileIcon, SunIcon, MoonIcon, PlusIcon, MinusIcon, TrashIcon, CloseIcon, MenuIcon } from './icons';
import { useCart } from '../contexts/CartContext';
import SearchModal from './SearchModal';

interface HeaderProps {
  navigateTo: (page: Page, context?: { productId?: number; category?: string }) => void;
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  currentPage: Page;
  allProducts: Product[];
}

const CartFlyout: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/60 z-[99] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-900/80 backdrop-blur-lg shadow-2xl transition-transform duration-500 ease-in-out z-[100] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full text-white">
                    <div className="flex justify-between items-center p-6 border-b border-white/10">
                        <h2 className="text-xl font-bold">Your Cart</h2>
                        <button onClick={onClose} className="hover:text-blue-400 transition-colors"><CloseIcon /></button>
                    </div>

                    {cartItems.length === 0 ? (
                         <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
                            <div className="relative mb-4">
                                <svg className="w-24 h-24 text-slate-700 animate-float" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.74414 7.23447C3.92654 5.952 5.06078 5 6.36831 5H17.6317C18.9392 5 20.0735 5.952 20.2559 7.23447L21.7559 17.2345C21.9807 18.8475 20.7303 20.25 19.1068 20.25H4.89319C3.26973 20.25 2.01931 18.8475 2.24414 17.2345L3.74414 7.23447Z" stroke="currentColor" strokeWidth="1.5"/>
                                    <path d="M9 10V8C9 6.34315 10.3431 5 12 5C13.6569 5 15 6.34315 15 8V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    <path className="animate-twinkle" d="M18 14L17.6 13.2L16.8 12.8L17.6 12.4L18 11.6L18.4 12.4L19.2 12.8L18.4 13.2L18 14Z" fill="currentColor"/>
                                </svg>
                                 <style>{`
                                    @keyframes float {
                                        0%, 100% { transform: translateY(0px); }
                                        50% { transform: translateY(-10px); }
                                    }
                                    .animate-float { animation: float 3s ease-in-out infinite; }
                                    @keyframes twinkle {
                                        0%, 100% { opacity: 1; transform: scale(1); }
                                        50% { opacity: 0.5; transform: scale(0.8); }
                                    }
                                    .animate-twinkle { animation: twinkle 1.5s ease-in-out infinite; animation-delay: 0.5s; }
                                `}</style>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Your Cart is a Blank Canvas</h3>
                            <p className="text-slate-400 max-w-xs">Looks like you haven't added anything yet. Let's find something for you!</p>
                        </div>
                    ) : (
                        <div className="flex-grow overflow-y-auto p-6 space-y-4">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex items-start space-x-4">
                                    <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-md" />
                                    <div className="flex-grow">
                                        <h3 className="font-semibold">{item.title}</h3>
                                        <p className="text-sm text-blue-400">
                                            ${(item.price * (1 - item.discountPercentage / 100)).toFixed(2)}
                                        </p>
                                        <div className="flex items-center mt-2">
                                            <div className="flex items-center border border-white/20 rounded-full text-sm">
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-white/10 rounded-l-full"><MinusIcon /></button>
                                                <span className="px-3 w-10 text-center">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-white/10 rounded-r-full"><PlusIcon /></button>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-400 transition-colors pt-1">
                                        <TrashIcon />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="p-6 border-t border-white/10 mt-auto">
                        <div className="flex justify-between items-center mb-4 font-bold text-lg">
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <button className="w-full bg-blue-500 text-white font-bold py-3 px-6 rounded-full hover:bg-blue-600 transition-all duration-300 disabled:bg-gray-600 disabled:opacity-50" disabled={cartItems.length === 0}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

const Header: React.FC<HeaderProps> = ({ navigateTo, theme, setTheme, currentPage, allProducts }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, isCartOpen, openCart, closeCart } = useCart();
  const [shouldShow, setShouldShow] = useState(true);
  const lastScrollY = useRef(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 10);

      if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
        setShouldShow(false);
      } else {
        setShouldShow(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'unset';
    }
    return () => {
        document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen, isSearchOpen]);

  const menuItems: Page[] = ['Home', 'Shop', 'Categories', 'Deals', 'Contact'];

  const handleMobileNav = (page: Page) => {
    navigateTo(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'top-4 mx-auto w-[95%] rounded-xl' : 'top-0 w-full rounded-none'
      } ${shouldShow ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div
        className={`transition-all duration-300 ease-in-out border  ${
          isScrolled
            ? 'backdrop-blur-xl bg-white/10 dark:bg-slate-900/50 border-white/20 dark:border-slate-700 shadow-lg'
            : 'bg-transparent border-transparent'
        }`}
      >
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter cursor-pointer" onClick={() => navigateTo('Home')}>
            B&S<span className="text-blue-400">.</span>
          </div>
          <ul className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <li key={item}>
                <button
                  onClick={() => navigateTo(item)}
                  className={`relative font-medium transition-colors duration-300 group ${
                    currentPage === item
                      ? 'text-blue-400'
                      : 'hover:text-blue-300'
                  }`}
                >
                  {item}
                  <span className={`absolute bottom-[-4px] left-0 w-full h-0.5 bg-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out ${currentPage === item ? 'scale-x-100' : ''}`}></span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center space-x-4 md:space-x-6">
            <button onClick={openSearch} className="hover:text-blue-300 transition-colors"><SearchIcon /></button>
            <button onClick={openCart} className="relative hover:text-blue-300 transition-colors">
                <CartIcon />
                {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                        {cartCount}
                    </span>
                )}
            </button>
            <button className="hidden md:block hover:text-blue-300 transition-colors"><ProfileIcon /></button>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button className="md:hidden hover:text-blue-300 transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
              <MenuIcon />
            </button>
          </div>
        </nav>
      </div>
    </header>
    <CartFlyout isOpen={isCartOpen} onClose={closeCart} />
    <SearchModal 
        isOpen={isSearchOpen} 
        onClose={closeSearch} 
        products={allProducts} 
        navigateTo={(page, id) => {
            navigateTo(page, { productId: id });
            closeSearch();
        }}
    />
    {/* Mobile Menu Flyout */}
    <div 
        className={`fixed inset-0 bg-black/60 z-[101] transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
    />
    <div className={`fixed top-0 left-0 h-full w-full max-w-xs bg-slate-900/80 backdrop-blur-lg shadow-2xl transition-transform duration-500 ease-in-out z-[102] ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full text-white p-6">
            <div className="flex justify-between items-center mb-10">
                <div className="text-2xl font-bold tracking-tighter" onClick={() => handleMobileNav('Home')}>
                    B&S<span className="text-blue-400">.</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-400 transition-colors"><CloseIcon /></button>
            </div>
            <ul className="flex flex-col items-start space-y-6">
                {menuItems.map((item) => (
                    <li key={item}>
                        <button
                            onClick={() => handleMobileNav(item)}
                            className={`relative text-lg font-medium transition-colors duration-300 group ${
                              currentPage === item
                                ? 'text-blue-400'
                                : 'hover:text-blue-300'
                            }`}
                        >
                            {item}
                        </button>
                    </li>
                ))}
            </ul>
            <div className="mt-auto flex items-center justify-center space-x-4">
              <button onClick={() => { openSearch(); setIsMobileMenuOpen(false); }} className="hover:text-blue-300 transition-colors"><SearchIcon /></button>
              <button className="hover:text-blue-300 transition-colors"><ProfileIcon /></button>
            </div>
        </div>
    </div>
    </>
  );
};

export default Header;