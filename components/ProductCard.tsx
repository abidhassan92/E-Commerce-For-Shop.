
import React, { useRef } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const rotateX = -1 * ((y - height / 2) / (height / 2)) * 8;
    const rotateY = ((x - width / 2) / (width / 2)) * 8;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative w-full bg-slate-900/50 border border-white/10 rounded-2xl shadow-lg transition-transform duration-300 ease-out h-full flex flex-col"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {product.discountPercentage > 0 && (
        <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1.5 rounded-full z-10" style={{ transform: 'translateZ(21px)' }}>
          -{Math.round(product.discountPercentage)}%
        </div>
      )}
      <div className="absolute inset-0 rounded-2xl bg-gradient-radial from-blue-500/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
           style={{
             background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.2), transparent 40%)'
           }}></div>
      <div className="p-4 md:p-6 flex flex-col items-center text-center flex-grow" style={{ transform: 'translateZ(20px)' }}>
        <div className="w-full aspect-square mb-4">
            <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover rounded-lg" />
        </div>
        <h3 className="text-md md:text-lg font-bold text-white mb-1 flex-grow">{product.title}</h3>
        <p className="text-sm text-gray-400 mb-2">{product.category}</p>
        <div className="flex items-baseline justify-center space-x-2">
            <p className="text-lg md:text-xl font-bold text-blue-400">
                ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
            </p>
            {product.discountPercentage > 0 && (
                <p className="text-md text-gray-500 line-through">
                    ${product.price.toFixed(2)}
                </p>
            )}
        </div>
        <button
          onClick={() => onViewDetails(product)}
          className="mt-4 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
