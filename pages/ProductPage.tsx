
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Product, ApiReview } from '../types';
import { StarIcon, PlusIcon, MinusIcon, UserAvatarIcon, CloseIcon } from '../components/icons';
import { useCart } from '../contexts/CartContext';
import { useRecentlyViewed } from '../contexts/RecentlyViewedContext';
import ProductCard from '../components/ProductCard';
import { useNotification } from '../contexts/NotificationContext';
import ScrollAnimator from '../components/ScrollAnimator';

interface ProductPageProps {
  product: Product;
  onSelectProduct: (productId: number) => void;
  allProducts: Product[];
}

interface Review {
  id: string | number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, onSelectProduct, allProducts }) => {
  const [mainImage, setMainImage] = useState(product.thumbnail);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, openCart } = useCart();
  const { addNotification } = useNotification();
  const [isAdded, setIsAdded] = useState(false);
  const { addProduct: addRecentlyViewed, recentlyViewedIds } = useRecentlyViewed();
  const reviewsRef = useRef<HTMLDivElement>(null);
  
  const [isLoading, setIsLoading] = useState(true);

  // Review state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [apiReviews, setApiReviews] = useState<Review[]>([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [showAllReviews, setShowAllReviews] = useState(false);

  // Form state
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [userName, setUserName] = useState('');
  const [userComment, setUserComment] = useState('');

  // Fetch detailed product data, including reviews
  useEffect(() => {
    const fetchProductDetails = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`https://dummyjson.com/products/${product.id}`);
            if (!response.ok) throw new Error('Network response was not ok');
            const detailedProduct: Product = await response.json();

            const fetchedApiReviews = (detailedProduct.reviews || []).map((review: ApiReview, index) => ({
                id: `api-${product.id}-${index}`, // Create a unique key
                name: review.reviewerName,
                rating: review.rating,
                comment: review.comment,
                date: new Date(review.date).toLocaleDateString(),
            }));
            setApiReviews(fetchedApiReviews);

            const storedReviews = localStorage.getItem(`reviews_${product.id}`);
            const userReviews = storedReviews ? JSON.parse(storedReviews) : [];
            
            setReviews([...userReviews, ...fetchedApiReviews]);

        } catch (error) {
            console.error("Failed to fetch product details:", error);
            // Fallback to no API reviews if fetch fails
            const storedReviews = localStorage.getItem(`reviews_${product.id}`);
            setReviews(storedReviews ? JSON.parse(storedReviews) : []);
        } finally {
            setIsLoading(false);
        }
    };

    fetchProductDetails();
  }, [product.id]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
    setMainImage(product.thumbnail);
    setQuantity(1);
    setIsAdded(false);
    setRatingFilter(null); // Reset filter on product change
    setShowAllReviews(false); // Reset view more on product change
  }, [product, addRecentlyViewed]);
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    addNotification(`${product.title} added to cart!`, 'success');
    setIsAdded(true);
    setTimeout(() => {
        setIsAdded(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    addNotification(`${product.title} added to cart!`, 'success');
    openCart();
  };
  
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (userRating > 0 && userName && userComment) {
        const newReview: Review = {
            id: Date.now(),
            name: userName,
            rating: userRating,
            comment: userComment,
            date: 'Just now'
        };
        
        const storedReviews = localStorage.getItem(`reviews_${product.id}`);
        const userReviews = storedReviews ? JSON.parse(storedReviews) : [];
        const updatedUserReviews = [newReview, ...userReviews];

        localStorage.setItem(`reviews_${product.id}`, JSON.stringify(updatedUserReviews));
        
        setReviews([...updatedUserReviews, ...apiReviews]);

        addNotification('Thank you for your review!', 'success');
        setIsReviewModalOpen(false);
        // Reset form
        setUserRating(0);
        setHoverRating(0);
        setUserName('');
        setUserComment('');
    }
  };

  const renderStars = (rating: number, interactive = false, onSetRating?: (r: number) => void, onSetHover?: (r: number) => void) => {
    const stars = [];
    const ratingToDisplay = interactive && hoverRating > 0 ? hoverRating : rating;

    for (let i = 1; i <= 5; i++) {
      stars.push(
        <button
          key={i}
          type="button"
          className={interactive ? 'cursor-pointer' : ''}
          onClick={interactive ? () => onSetRating?.(i) : undefined}
          onMouseEnter={interactive ? () => onSetHover?.(i) : undefined}
          onMouseLeave={interactive ? () => onSetHover?.(0) : undefined}
          aria-label={`Rate ${i} star${i > 1 ? 's' : ''}`}
        >
          <StarIcon filled={i <= ratingToDisplay} />
        </button>
      );
    }
    return stars;
  };
  
  const averageRating = useMemo(() => {
    if (reviews.length === 0) return product.rating;
    const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (totalRating / reviews.length);
  }, [reviews, product.rating]);

  const ratingBreakdown = useMemo(() => {
    const counts: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
        if (review.rating >= 1 && review.rating <= 5) {
            counts[review.rating]++;
        }
    });
    const total = reviews.length;
    if (total === 0) return Object.keys(counts).map(key => ({ rating: parseInt(key), count: 0, percentage: 0 })).sort((a,b)=>b.rating-a.rating);

    return Object.entries(counts).map(([rating, count]) => ({
        rating: parseInt(rating),
        count,
        percentage: (count / total) * 100
    })).sort((a, b) => b.rating - a.rating);
  }, [reviews]);

  const filteredReviews = useMemo(() => {
      if (ratingFilter === null) return reviews;
      return reviews.filter(review => review.rating === ratingFilter);
  }, [reviews, ratingFilter]);

  const reviewsToShow = showAllReviews ? filteredReviews : filteredReviews.slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const img = target.querySelector('img');
    if (!img) return;

    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    img.style.transformOrigin = `${x}px ${y}px`;
    img.style.transform = 'scale(2)';
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const img = target.querySelector('img');
    if (img) {
      img.style.transformOrigin = 'center center';
      img.style.transform = 'scale(1)';
    }
  };

  const recentlyViewedProducts = recentlyViewedIds
    .filter(id => id !== product.id)
    .map(id => allProducts.find(p => p.id === id))
    .filter((p): p is Product => p !== undefined)
    .slice(0, 8);
    
  const relatedProducts = useMemo(() => {
    if (!allProducts || !product) return [];
    return allProducts
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [allProducts, product]);

  return (
    <>
    <div className="container mx-auto px-6 py-12">
      <ScrollAnimator>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Image Gallery */}
            <div>
              <div 
                className="aspect-square mb-4 rounded-lg overflow-hidden cursor-zoom-in border border-white/10"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={mainImage} 
                  alt={product.title} 
                  className="w-full h-full object-contain transition-transform duration-200 ease-out" 
                />
              </div>
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {[product.thumbnail, ...product.images].slice(0, 5).map((img, index) => (
                  <button key={index} onClick={() => setMainImage(img)} className={`w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 ${mainImage === img ? 'border-blue-500' : 'border-transparent'}`}>
                    <img src={img} alt={`${product.title} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              <p className="text-sm text-blue-400 font-semibold mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold mb-3">{product.title}</h1>
              <button
                 onClick={() => reviewsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                 className="flex items-center mb-4 group"
              >
                  <div className="flex">{renderStars(averageRating)}</div>
                  <span className="text-gray-400 ml-3 group-hover:underline">({reviews.length} reviews)</span>
              </button>
              <p className="text-gray-300 mb-6 text-base">{product.description}</p>
              
              <div className="flex items-baseline space-x-3 mb-6">
                  <span className="text-4xl font-bold text-blue-400">
                      ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
                  </span>
                  <span className="text-2xl text-gray-500 line-through">${product.price.toFixed(2)}</span>
                  <span className="text-md font-bold text-green-400 bg-green-500/20 px-3 py-1 rounded-md">
                      {Math.round(product.discountPercentage)}% OFF
                  </span>
              </div>

              <div className="mb-6">
                  <span className={`font-semibold ${product.stock > 5 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {product.stock > 0 ? `Only ${product.stock} left in stock` : 'Out of Stock'}
                  </span>
              </div>
              
              <div className="flex items-center space-x-4 mb-8">
                  <div className="flex items-center border border-white/20 rounded-full">
                      <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 hover:bg-white/10 rounded-l-full"><MinusIcon /></button>
                      <span className="px-6 w-16 text-center font-bold">{quantity}</span>
                      <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="p-3 hover:bg-white/10 rounded-r-full"><PlusIcon /></button>
                  </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button 
                      onClick={handleAddToCart}
                      disabled={product.stock === 0 || isAdded} 
                      className={`w-full text-blue-500 border-2 border-blue-500 font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 disabled:cursor-not-allowed disabled:scale-100 disabled:border-gray-600 disabled:text-gray-600 ${
                          isAdded ? 'bg-blue-500 text-white' : ''
                      }`}
                  >
                    {isAdded ? 'Added ✓' : 'Add to Cart'}
                  </button>
                   <button 
                      onClick={handleBuyNow}
                      disabled={product.stock === 0} 
                      className="w-full bg-blue-500 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 shadow-lg shadow-blue-500/30 transform hover:scale-105 hover:bg-blue-600 disabled:cursor-not-allowed disabled:shadow-none disabled:scale-100 disabled:bg-gray-600"
                  >
                    Buy Now
                  </button>
              </div>
            </div>
        </div>
      </ScrollAnimator>

        {/* Customer Reviews Section */}
        <ScrollAnimator>
            <div ref={reviewsRef} className="border-t border-white/10 mt-24 pt-12">
                <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-8 md:p-12">
                {isLoading ? <div className="text-center text-gray-400">Loading reviews...</div> :
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Left: Rating Summary */}
                        <div className="lg:col-span-1 space-y-6">
                            <h3 className="text-2xl font-bold">Customer Reviews</h3>
                            <div className="flex items-center gap-2">
                                <div className="flex">{renderStars(averageRating)}</div>
                                <p className="text-xl font-bold">{averageRating.toFixed(1)}</p>
                                <p className="text-gray-400">({reviews.length})</p>
                            </div>
                            <div className="space-y-2">
                                {ratingBreakdown.map(({ rating, percentage }) => (
                                    <div key={rating} className="flex items-center gap-2 cursor-pointer group" onClick={() => { setRatingFilter(ratingFilter === rating ? null : rating); setShowAllReviews(false); }}>
                                        <span className={`text-sm font-medium ${ratingFilter === rating ? 'text-blue-400' : 'text-gray-400'}`}>{rating} star</span>
                                        <div className="w-full bg-slate-700 rounded-full h-2.5">
                                            <div className="bg-blue-500 h-2.5 rounded-full transition-all duration-500 group-hover:bg-blue-400" style={{ width: `${percentage}%` }}></div>
                                        </div>
                                        <span className={`text-sm font-medium w-12 text-right ${ratingFilter === rating ? 'text-white' : 'text-gray-400'}`}>{Math.round(percentage)}%</span>
                                    </div>
                                ))}
                            </div>
                            {ratingFilter && (
                                <button onClick={() => { setRatingFilter(null); setShowAllReviews(false); }} className="text-sm text-blue-400 hover:underline">Show all reviews</button>
                            )}
                            <button onClick={() => setIsReviewModalOpen(true)} className="w-full mt-4 bg-blue-500 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
                                Leave a Review
                            </button>
                        </div>

                        {/* Right: Reviews List */}
                        <div className="lg:col-span-2">
                            <div className="space-y-6">
                                {reviewsToShow.length > 0 ? reviewsToShow.map(review => (
                                    <div key={review.id} className="bg-slate-800/50 p-6 rounded-lg border border-white/10">
                                        <div className="flex items-start gap-4">
                                            <div className="bg-slate-700 rounded-full p-2 mt-1">
                                                <UserAvatarIcon />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div>
                                                        <p className="font-bold">{review.name}</p>
                                                        <div className="flex">{renderStars(review.rating)}</div>
                                                    </div>
                                                    <p className="text-sm text-gray-400">{review.date}</p>
                                                </div>
                                                <p className="text-gray-300">{review.comment}</p>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center text-gray-400 py-10">
                                        <p>No reviews {ratingFilter ? `for ${ratingFilter}-star rating` : ''} yet.</p>
                                        <p>Be the first to share your thoughts!</p>
                                    </div>
                                )}
                            </div>

                            {filteredReviews.length > 3 && (
                                <div className="mt-8 text-center">
                                    <button
                                        onClick={() => setShowAllReviews(prev => !prev)}
                                        className="font-semibold text-blue-400 hover:underline transition-colors"
                                    >
                                        {showAllReviews ? 'Show Less' : `View All ${filteredReviews.length} Reviews`}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                }
                </div>
            </div>
        </ScrollAnimator>


        {relatedProducts.length > 0 && (
          <ScrollAnimator>
            <div className="border-t border-white/10 mt-24 pt-12">
              <h2 className="text-3xl font-bold mb-8 text-center">More From {product.category}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} onViewDetails={(prod) => onSelectProduct(prod.id)} />
                ))}
              </div>
            </div>
          </ScrollAnimator>
        )}
        
        {recentlyViewedProducts.length > 0 && (
          <ScrollAnimator>
            <div className="border-t border-white/10 mt-24 pt-12">
              <h2 className="text-3xl font-bold mb-8 text-center">You Recently Viewed</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {recentlyViewedProducts.map(p => (
                  <button
                    key={p.id}
                    onClick={() => onSelectProduct(p.id)}
                    className="w-full rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 focus:border-blue-500 transition-all duration-300 group"
                    aria-label={`View details for ${p.title}`}
                  >
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </button>
                ))}
              </div>
            </div>
          </ScrollAnimator>
        )}
    </div>

    {/* Review Modal */}
    {isReviewModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsReviewModalOpen(false)}></div>
            <div className="relative bg-slate-900/80 backdrop-blur-lg border border-white/20 rounded-2xl p-8 w-full max-w-lg shadow-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold">Leave a Review</h3>
                    <button onClick={() => setIsReviewModalOpen(false)} className="hover:text-blue-400 transition-colors"><CloseIcon /></button>
                </div>
                <form onSubmit={handleSubmitReview}>
                    <div className="mb-4">
                        <label className="block mb-2 text-sm font-medium">Your Rating</label>
                        <div className="flex items-center" onMouseLeave={() => setHoverRating(0)}>
                            {renderStars(userRating, true, setUserRating, setHoverRating)}
                        </div>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="modal-name" className="block mb-2 text-sm font-medium">Your Name</label>
                        <input type="text" id="modal-name" value={userName} onChange={(e) => setUserName(e.target.value)} className="bg-slate-900/50 border border-white/20 text-white text-sm rounded-lg block w-full p-2.5" placeholder="e.g., Jane Doe" required />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="modal-comment" className="block mb-2 text-sm font-medium">Your Review</label>
                        <textarea id="modal-comment" value={userComment} onChange={(e) => setUserComment(e.target.value)} rows={4} className="bg-slate-900/50 border border-white/20 text-white text-sm rounded-lg block w-full p-2.5" placeholder="Share your thoughts..." required></textarea>
                    </div>
                    <button type="submit" className="w-full text-white bg-blue-500 hover:bg-blue-600 font-bold rounded-lg text-sm px-5 py-3 text-center transition-colors">Submit Review</button>
                </form>
            </div>
        </div>
    )}
    </>
  );
};

export default ProductPage;
