'use client';

import { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion';
import { Download, Heart, User, Eye, Sparkles } from 'lucide-react';
import { PexelsPhoto } from '@/lib/pexels';
import { cn } from '@/lib/utils';

interface EnhancedPhotoCardProps {
  photo: PexelsPhoto;
  index: number;
  onImageClick: (photo: PexelsPhoto) => void;
}

export function EnhancedPhotoCard({
  photo,
  index,
  onImageClick,
}: EnhancedPhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });

  // Advanced scroll-based animations
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring animations
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [100, -100]), {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]),
    {
      stiffness: 100,
      damping: 30,
    },
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.8, 1, 1, 0.8],
  );
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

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

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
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
      ref={cardRef}
      style={{
        y,
        rotateX,
        scale: isInView ? scale : 0.8,
        opacity: isInView ? opacity : 0,
      }}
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
      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/25 transform-gpu perspective-1000"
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
              isHovered ? 'scale-110 brightness-110' : 'scale-100',
            )}
            style={{
              filter: isHovered
                ? 'saturate(1.2) contrast(1.1)'
                : 'saturate(1) contrast(1)',
            }}
          />

          {/* Magical sparkle effect on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                animate={{
                  x: [0, Math.random() * 200 - 100],
                  y: [0, Math.random() * 200 - 100],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </motion.div>

          {/* Enhanced hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent backdrop-blur-sm"
          >
            {/* Animated view button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{
                  scale: isHovered ? 1 : 0,
                  rotate: isHovered ? 0 : -180,
                }}
                transition={{ duration: 0.4, type: 'spring', stiffness: 200 }}
                className="p-4 bg-white/20 backdrop-blur-md rounded-full border border-white/30 shadow-lg"
              >
                <Eye className="w-8 h-8 text-white" />
              </motion.div>
            </div>

            {/* Floating sparkles */}
            <Sparkles className="absolute top-4 left-4 w-6 h-6 text-white/60 animate-pulse" />
          </motion.div>
        </motion.div>

        {/* Enhanced action buttons */}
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
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className={cn(
              'p-3 rounded-full backdrop-blur-md transition-all duration-300 border border-white/20 shadow-lg',
              isLiked
                ? 'bg-red-500/80 text-white shadow-red-500/25'
                : 'bg-white/20 text-white hover:bg-white/30',
            )}
          >
            <Heart className={cn('w-5 h-5', isLiked && 'fill-current')} />
          </motion.button>

          <motion.button
            initial={{ x: 50, opacity: 0 }}
            animate={{
              x: isHovered ? 0 : 50,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3, delay: 0.2 }}
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDownload}
            className="p-3 rounded-full bg-gradient-to-r from-purple-500/80 to-pink-500/80 backdrop-blur-md text-white hover:from-purple-600/80 hover:to-pink-600/80 transition-all duration-300 border border-white/20 shadow-lg shadow-purple-500/25"
          >
            <Download className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Enhanced photographer info */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{
            y: isHovered ? 0 : 50,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 text-white">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <User className="w-5 h-5" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {photo.photographer}
              </p>
              <p className="text-xs text-white/70">
                {photo.width} × {photo.height} • ID: {photo.id}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Animated border gradient */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-cyan-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `conic-gradient(from ${
              mousePosition.x * 10
            }deg, rgba(147, 51, 234, 0.3), rgba(236, 72, 153, 0.3), rgba(6, 182, 212, 0.3), rgba(147, 51, 234, 0.3))`,
          }}
        />
      </div>
    </motion.div>
  );
}
