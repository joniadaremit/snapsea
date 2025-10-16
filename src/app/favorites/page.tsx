'use client';

import { motion } from 'framer-motion';
import { Heart, ArrowLeft, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useFavorites } from '@/contexts/favorites-context';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { FavoritePhotoCard } from '@/components/ui/favorite-photo-card';
import { AdvancedModal } from '@/components/ui/advanced-modal';
import { ConfirmationModal } from '@/components/ui/confirmation-modal';

import { useState } from 'react';
import { PexelsPhoto } from '@/lib/pexels';

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites();
  const [selectedPhoto, setSelectedPhoto] = useState<PexelsPhoto | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const handleImageClick = (photo: PexelsPhoto) => {
    setSelectedPhoto(photo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPhoto(null);
  };

  const handleClearAll = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmClear = () => {
    clearFavorites();
  };

  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        {/* Enhanced Animated Background */}
        <AnimatedBackground />

        <div className="relative z-10">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-20 pb-16 px-6"
          >
            <div className="max-w-7xl mx-auto">
              {/* Navigation */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8 flex gap-4"
              >
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors duration-300 border border-white/20"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Search
                </Link>
              </motion.div>

              <div className="text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="flex items-center justify-center gap-4 mb-6"
                >
                  <Heart className="w-12 h-12 text-red-400 fill-current" />
                  <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
                    Favorites
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-xl text-white/70 mb-8 max-w-2xl mx-auto"
                >
                  Your collection of beautiful photos you&apos;ve loved.
                  {favorites.length > 0 && (
                    <span className="block mt-2 text-cyan-400 font-medium">
                      {favorites.length} photo
                      {favorites.length !== 1 ? 's' : ''} saved
                    </span>
                  )}
                </motion.p>

                {/* Clear All Button */}
                {favorites.length > 0 && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClearAll}
                    className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-red-500 backdrop-blur-md rounded-full text-white hover:bg-red-500/80 transition-colors duration-300 border border-red-500/30"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All Favorites
                  </motion.button>
                )}
              </div>
            </div>
          </motion.header>

          {/* Main content */}
          <main className="px-6 pb-20">
            <div className="max-w-7xl mx-auto">
              {favorites.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-center py-20"
                >
                  <div className="text-8xl mb-6">💔</div>
                  <h3 className="text-3xl font-semibold text-white mb-4">
                    No favorites yet
                  </h3>
                  <p className="text-white/60 text-lg mb-8 max-w-md mx-auto">
                    Start exploring and click the heart icon on photos you love
                    to save them here.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-mediuium hover:from-purple-600 hover:to-pink-600 transition-colors duration-300 shadow-lg"
                  >
                    Start Exploring
                    <ArrowLeft className="w-5 h-5 rotate-180" />
                  </Link>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {favorites.map((photo, index) => (
                    <FavoritePhotoCard
                      key={photo.id}
                      photo={photo}
                      index={index}
                      onImageClick={handleImageClick}
                    />
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>

        {/* Advanced Modal */}
        <AdvancedModal
          photo={selectedPhoto}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

        {/* Confirmation Modal */}
        <ConfirmationModal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          onConfirm={handleConfirmClear}
          title="Clear All Favorites"
          message={`Are you sure you want to remove all ${
            favorites.length
          } favorite${
            favorites.length !== 1 ? 's' : ''
          }? This action cannot be undone.`}
          confirmText="Clear All"
          cancelText="Keep Favorites"
          type="danger"
        />
      </div>
    </>
  );
}
