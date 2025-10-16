'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { X } from 'lucide-react';
import { PexelsPhoto } from '@/lib/pexels';
import { useFavorites } from '@/contexts/favorites-context';
import { cn } from '@/lib/utils';

interface FavoritePhotoCardProps {
  photo: PexelsPhoto;
  index: number;
  onImageClick: (photo: PexelsPhoto) => void;
}

export function FavoritePhotoCard({
  photo,
  index,
  onImageClick,
}: FavoritePhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const { removeFromFavorites } = useFavorites();

  //   // Advanced scroll-based animations
  //   const { scrollYProgress } = useScroll({
  //     target: cardRef,
  //     offset: ['start end', 'end start'],
  //   });

  //   // Smooth spring animations
  //   const y = useSpring(useTransform(scrollYProgress, [0, 1], [100, -100]), {
  //     stiffness: 100,
  //     damping: 30,
  //     restDelta: 0.001,
  //   });

  //   const rotateX = useSpring(
  //     useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]),
  //     {
  //       stiffness: 100,
  //       damping: 30,
  //     },
  //   );

  //   const scale = useTransform(
  //     scrollYProgress,
  //     [0, 0.2, 0.8, 1],
  //     [0.8, 1, 1, 0.8],
  //   );
  //   const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Mouse tracking for 3D effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setMousePosition({ x: (x - 0.5) * 20, y: (y - 0.5) * 20 });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleRemoveFromFavorites = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeFromFavorites(photo.id);
  };

  return (
    <motion.div
      ref={cardRef}
      //   style={{
      //     y,
      //     rotateX,
      //     scale: isInView ? scale : 0.8,
      //     opacity: isInView ? opacity : 0,
      //   }}
      initial={{ opacity: 0, y: 100, rotateX: 15 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              rotateX: 0,
              rotateY: mousePosition.x,
              rotateZ: mousePosition.y * 0.1,
            }
          : {}
      }
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 transition-all duration-700 transform-gpu perspective-1000 cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        {/* Shimmer effect while loading */}
        {!isLoaded && (
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"
            style={{ backgroundColor: photo.avg_color + '20' }}
          />
        )}

        {/* Main image with advanced effects */}
        <motion.div
          className="relative w-full h-full cursor-pointer overflow-hidden"
          onClick={() => onImageClick(photo)}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <motion.img
            src={photo.src.medium}
            alt={photo.alt}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={cn(
              'w-full h-full object-cover transition-all duration-700',
              isLoaded ? 'opacity-100' : 'opacity-0',
              isHovered ? 'scale-110' : 'scale-100',
            )}
          />
        </motion.div>

        {/* Action buttons - Only Remove from Favorites */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <motion.button
            initial={{ x: 50, opacity: 0 }}
            animate={{
              x: isHovered ? 0 : 50,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3, delay: 0.1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleRemoveFromFavorites}
            className="p-3 rounded-full bg-red-500/80 backdrop-blur-md text-white hover:bg-red-600/80 transition-all duration-300 border border-white/20 shadow-lg shadow-red-500/25"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
