'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { PexelsPhoto } from '@/lib/pexels';

interface AdvancedModalProps {
  photo: PexelsPhoto | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AdvancedModal({ photo, isOpen, onClose }: AdvancedModalProps) {
  const [imageReady, setImageReady] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (photo) {
      setImageReady(false);
      setImageError(false);

      // Preload image
      const img = new Image();
      img.onload = () => {
        // Remove delay for immediate display
        setImageReady(true);
      };
      img.onerror = () => {
        setImageError(true);
        setImageReady(true); // Show fallback
      };
      img.src = photo.src.large2x;
    }
  }, [photo]);

  //   const handleDownload = async () => {
  //     if (!photo) return;

  //     try {
  //       const response = await fetch(photo.src.large2x);
  //       const blob = await response.blob();
  //       const url = window.URL.createObjectURL(blob);
  //       const a = document.createElement('a');
  //       a.href = url;
  //       a.download = `photo-${photo.id}-large.jpg`;
  //       document.body.appendChild(a);
  //       a.click();
  //       document.body.removeChild(a);
  //       window.URL.revokeObjectURL(url);
  //     } catch (error) {
  //       console.error('Download failed:', error);
  //     }
  //   };

  //   const handleShare = async () => {
  //     if (!photo) return;

  //     if (navigator.share) {
  //       try {
  //         await navigator.share({
  //           title: photo.alt || 'Beautiful Photo',
  //           text: `Check out this amazing photo by ${photo.photographer}`,
  //           url: photo.url,
  //         });
  //       } catch (error) {
  //         console.error('Share failed:', error);
  //       }
  //     } else {
  //       // Fallback: copy to clipboard
  //       navigator.clipboard.writeText(photo.url);
  //     }
  //   };

  if (!photo) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Enhanced Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />

          {/* Floating particles in background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white/30 rounded-full"
                animate={{
                  x: [0, Math.random() * 100 - 50, 0],
                  y: [0, Math.random() * 100 - 50, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: Math.random() * 8 + 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotateY: -15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.5, opacity: 0, rotateY: 15 }}
            transition={{
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
              type: 'spring',
              stiffness: 300,
              damping: 30,
            }}
            className="relative max-w-[95vw] max-h-[95vh] w-full h-full glass-effect rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="cursor-pointer absolute top-6 right-6 z-20 p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/70 transition-colors duration-300 border border-white/20"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Info Toggle Button */}
            {/* <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowInfo(!showInfo)}
              className="absolute top-6 right-20 z-20 p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/70 transition-colors duration-300 border border-white/20"
            >
              <Info className="w-6 h-6" />
            </motion.button> */}

            <div className="w-full h-full">
              {/* Image Section */}
              <div
                className="relative overflow-hidden flex items-center justify-center w-full h-full"
                style={{
                  backgroundColor: photo.avg_color + '20',
                  backgroundImage: `linear-gradient(45deg, ${photo.avg_color}10, ${photo.avg_color}30)`,
                }}
              >
                {/* Thumbnail Background - Always visible */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={photo.src.small}
                    alt={photo.alt}
                    className="max-w-full max-h-full object-contain blur-sm opacity-50 scale-105"
                    draggable={false}
                  />
                </div>

                {/* Loading Skeleton */}
                <AnimatePresence>
                  {!imageReady && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 z-10 flex items-center justify-center"
                    >
                      {!imageError ? (
                        <div className="flex flex-col items-center gap-4">
                          {/* Loading spinner */}
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                            className="w-12 h-12 border-4 border-white/30 border-t-white/80 rounded-full"
                          />

                          {/* Loading text */}
                          <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="text-white/80 text-sm font-medium"
                          >
                            Loading high quality...
                          </motion.div>
                        </div>
                      ) : (
                        /* Error state */
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="flex flex-col items-center gap-4 z-20"
                        >
                          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                            <span className="text-red-400 text-2xl">⚠</span>
                          </div>
                          <div className="text-white/80 text-center">
                            <p className="font-medium">
                              Failed to load high quality image
                            </p>
                            <p className="text-sm text-white/60 mt-1">
                              Showing preview quality
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* High Quality Image Container */}
                <AnimatePresence>
                  {imageReady && !imageError && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="absolute inset-0 w-full h-full flex items-center justify-center z-10"
                    >
                      <img
                        src={photo.src.large2x}
                        alt={photo.alt}
                        className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl select-none"
                        draggable={false}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Fallback Image */}
                <AnimatePresence>
                  {imageReady && imageError && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="flex items-center justify-center w-full h-full"
                    >
                      <img
                        src={photo.src.medium}
                        alt={photo.alt}
                        className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl select-none opacity-80"
                        onError={() => {
                          // If medium also fails, try small
                          const img = document.querySelector(
                            'img[src="' + photo.src.medium + '"]',
                          ) as HTMLImageElement;
                          if (img) img.src = photo.src.small;
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Image overlay controls */}
                {/* <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 flex justify-center gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={cn(
                      'px-6 py-3 rounded-full backdrop-blur-md font-medium transition-all duration-300 border border-white/20 shadow-lg',
                      isLiked
                        ? 'bg-red-500/80 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30',
                    )}
                  >
                    <Heart
                      className={cn(
                        'w-5 h-5 mr-2 inline',
                        isLiked && 'fill-current',
                      )}
                    />
                    {isLiked ? 'Liked' : 'Like'}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleShare}
                    className="px-6 py-3 bg-blue-500/80 backdrop-blur-md text-white rounded-full font-medium hover:bg-blue-600/80 transition-colors duration-300 border border-white/20 shadow-lg"
                  >
                    <Share2 className="w-5 h-5 mr-2 inline" />
                    Share
                  </motion.button>
                </motion.div> */}
              </div>

              {/* Info Panel */}
              {/* <AnimatePresence>
                {showInfo && (
                  <motion.div
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="lg:w-96 p-8 bg-black/40 backdrop-blur-xl border-l border-white/10"
                  >
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3">
                          {photo.alt || 'Beautiful Photo'}
                        </h3>
                        <p className="text-white/60 text-sm">
                          {photo.width} × {photo.height} pixels • ID: {photo.id}
                        </p>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        onClick={() =>
                          window.open(photo.photographer_url, '_blank')
                        }
                        className="flex items-center gap-4 p-4 bg-white/10 rounded-2xl cursor-pointer hover:bg-white/20 transition-colors duration-300 border border-white/10"
                      >
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                          <User className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-semibold">
                            {photo.photographer}
                          </p>
                          <p className="text-white/60 text-sm">Photographer</p>
                        </div>
                        <ExternalLink className="w-5 h-5 text-white/60" />
                      </motion.div>

                      <div>
                        <p className="text-white/80 text-sm mb-3 font-medium">
                          Dominant Color
                        </p>
                        <div className="flex items-center gap-3">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-12 h-12 rounded-xl border-2 border-white/20 shadow-lg"
                            style={{ backgroundColor: photo.avg_color }}
                          />
                          <div>
                            <span className="text-white/80 text-sm font-mono block">
                              {photo.avg_color}
                            </span>
                            <span className="text-white/50 text-xs">
                              Average color
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                          <p className="text-white/60 text-xs uppercase tracking-wide">
                            Width
                          </p>
                          <p className="text-white font-semibold">
                            {photo.width}px
                          </p>
                        </div>
                        <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                          <p className="text-white/60 text-xs uppercase tracking-wide">
                            Height
                          </p>
                          <p className="text-white font-semibold">
                            {photo.height}px
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence> */}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
