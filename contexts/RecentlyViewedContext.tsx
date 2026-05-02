
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const MAX_RECENTLY_VIEWED = 8;

interface RecentlyViewedContextType {
  recentlyViewedIds: number[];
  addProduct: (productId: number) => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export const RecentlyViewedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<number[]>([]);

  useEffect(() => {
    try {
      const storedIds = localStorage.getItem('recentlyViewed');
      if (storedIds) {
        setRecentlyViewedIds(JSON.parse(storedIds));
      }
    } catch (error) {
      console.error("Failed to parse recently viewed items from localStorage", error);
      setRecentlyViewedIds([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewedIds));
    } catch (error) {
      console.error("Failed to save recently viewed items to localStorage", error);
    }
  }, [recentlyViewedIds]);

  const addProduct = useCallback((productId: number) => {
    setRecentlyViewedIds(prevIds => {
      // Remove the product if it already exists to move it to the front
      const filteredIds = prevIds.filter(id => id !== productId);
      // Add the new product ID to the beginning of the array
      const newIds = [productId, ...filteredIds];
      // Limit the number of recently viewed items
      return newIds.slice(0, MAX_RECENTLY_VIEWED);
    });
  }, []);

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewedIds, addProduct }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
};

export const useRecentlyViewed = () => {
  const context = useContext(RecentlyViewedContext);
  if (context === undefined) {
    throw new Error('useRecentlyViewed must be used within a RecentlyViewedProvider');
  }
  return context;
};
