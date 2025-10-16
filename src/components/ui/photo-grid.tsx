'use client';

import { PexelsPhoto } from '@/lib/pexels';
import { PhotoCard } from './photo-card';
import { motion } from 'framer-motion';

interface PhotoGridProps {
  photos: PexelsPhoto[];
  loading?: boolean;
  onImageClick: (photo: PexelsPhoto) => void;
}

export function PhotoGrid({ photos, loading, onImageClick }: PhotoGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-500"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-cyan-400/20 to-blue-600/20 animate-pulse" />

              {/* Shimmer effect */}
              <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

              {/* Loading content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                {/* Camera icon */}
                <div className="w-16 h-16 mb-4 rounded-full bg-white/10 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </div>

                {/* Loading text */}
                <div className="text-white/60 text-sm mb-2">
                  Loading photo...
                </div>

                {/* Progress bar */}
                <div className="w-20 h-1 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              </div>

              {/* Skeleton buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
              </div>

              {/* Skeleton photographer info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-white/20 animate-pulse" />
                  <div className="h-3 bg-white/20 rounded flex-1 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <div className="text-6xl mb-4">📸</div>
        <h3 className="text-2xl font-semibold text-white mb-2">
          No photos found
        </h3>
        <p className="text-white/60">Try searching for something else</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          index={index}
          onImageClick={onImageClick}
        />
      ))}
    </div>
  );
}
