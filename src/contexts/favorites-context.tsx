'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { PexelsPhoto } from '@/lib/pexels';

interface FavoritesContextType {
  favorites: PexelsPhoto[];
  addToFavorites: (photo: PexelsPhoto) => void;
  removeFromFavorites: (photoId: number) => void;
  isFavorite: (photoId: number) => boolean;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<PexelsPhoto[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('photo-favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('photo-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (photo: PexelsPhoto) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === photo.id)) {
        return prev; // Already in favorites
      }
      return [...prev, photo];
    });
  };

  const removeFromFavorites = (photoId: number) => {
    setFavorites((prev) => prev.filter((photo) => photo.id !== photoId));
  };

  const isFavorite = (photoId: number) => {
    return favorites.some((photo) => photo.id === photoId);
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
