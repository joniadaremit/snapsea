'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Heart, User } from 'lucide-react';
import { PexelsPhoto } from '@/lib/pexels';
import { useFavorites } from '@/contexts/favorites-context';
import { cn } from '@/lib/utils';

interface PhotoCardProps {
  photo: PexelsPhoto;
  index: number;
  onImageClick: (photo: PexelsPhoto) => void;
  onImageLoad?: () => void;
}

export function PhotoCard({
  photo,
  index,
  onImageClick,
  onImageLoad,
}: PhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const isLiked = isFavorite(photo.id);

  const handleDownload = async () => {
    try {
      const response = await fetch(photo.src.large);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `photo-${photo.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onClick={() => onImageClick(photo)}
      className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.img
          ref={imgRef}
          src={photo.src.medium}
          alt={photo.alt}
          loading="lazy"
          onLoad={() => {
            setIsLoaded(true);
            onImageLoad?.();
          }}
          className={cn(
            'w-full h-full object-cover transition-all duration-700 group-hover:scale-110 cursor-pointer',
            isLoaded ? 'opacity-100' : 'opacity-0',
          )}
        />

        {/* Loading placeholder */}
        {!isLoaded && (
          <div
            className="absolute inset-0 animate-pulse"
            style={{ backgroundColor: photo.avg_color }}
          />
        )}

        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        >
          {/* Action buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                if (isLiked) {
                  removeFromFavorites(photo.id);
                } else {
                  addToFavorites(photo);
                }
              }}
              className={cn(
                'cursor-pointer p-2 rounded-full backdrop-blur-md transition-colors duration-300',
                isLiked
                  ? 'bg-red-500/80 text-white'
                  : 'bg-white/20 text-white hover:bg-pink-300',
              )}
            >
              <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                handleDownload();
              }}
              className="cursor-pointer p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-green-500 transition-colors duration-300"
            >
              <Download className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Photographer info */}
          <div className="absolute bottom-4 left-4 right-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 text-white"
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium truncate">
                {photo.photographer}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
