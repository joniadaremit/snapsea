'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { SearchInput } from '@/components/ui/search-input';
import { PhotoGrid } from '@/components/ui/photo-grid';
import { FloatingActionButton } from '@/components/ui/floating-action-button';
import { AdvancedModal } from '@/components/ui/advanced-modal';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { PexelsPhoto, GalleryApiResponse } from '@/lib/pexels';
import { useFavorites } from '@/contexts/favorites-context';
import { getApiUrl } from '@/lib/api-config';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [photos, setPhotos] = useState<PexelsPhoto[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<PexelsPhoto | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setNewPhotosLoaded] = useState(0);
  const [expectedNewPhotos, setExpectedNewPhotos] = useState(0);
  const { favorites } = useFavorites();

  const searchPhotos = useCallback(
    async (
      searchQuery: string,
      pageNum: number = 1,
      append: boolean = false,
    ) => {
      try {
        if (append) {
          setLoadingMore(true);
        } else {
          setLoading(true);
        }

        const params: Record<string, string> = {
          page: pageNum.toString(),
          per_page: '20',
        };

        if (searchQuery.trim()) {
          params.query = searchQuery;
        }

        const response = await axios.get(getApiUrl('/photos'), { params });
        const data: GalleryApiResponse = response.data;

        setPhotos((prevPhotos) => {
          if (append) {
            // Filter out duplicates by checking existing photo IDs
            const existingIds = new Set(prevPhotos.map((photo) => photo.id));
            const newPhotos = data.data.filter(
              (photo) => !existingIds.has(photo.id),
            );

            // Set expected count for new photos
            setExpectedNewPhotos(newPhotos.length);
            setNewPhotosLoaded(0);

            return [...prevPhotos, ...newPhotos];
          } else {
            setExpectedNewPhotos(0);
            setNewPhotosLoaded(0);
            return data.data;
          }
        });
        setHasMore(data.pagination.has_more);
      } catch (error) {
        console.error('Error fetching photos:', error);
        if (axios.isAxiosError(error)) {
          console.error('Axios error:', error.response?.data || error.message);
        }
      } finally {
        setLoading(false);
        // Don't set loadingMore to false immediately, wait for images to load
        if (!append) {
          setLoadingMore(false);
        }
        setInitialLoad(false);
      }
    },
    [], // Remove photos dependency
  );

  const handleSearch = () => {
    setCurrentPage(1);
    setPhotos([]);
    setHasMore(true);
    searchPhotos(query, 1, false);
  };

  const handleImageClick = (photo: PexelsPhoto) => {
    console.log('Image clicked:', photo.id); // Debug log
    setSelectedPhoto(photo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPhoto(null);
  };

  const handleImageLoad = useCallback(() => {
    setNewPhotosLoaded((prev) => {
      const newCount = prev + 1;
      // If all new photos are loaded, hide loading cards
      if (newCount >= expectedNewPhotos && expectedNewPhotos > 0) {
        setLoadingMore(false);
        setExpectedNewPhotos(0);
        return 0;
      }
      return newCount;
    });
  }, [expectedNewPhotos]);

  const loadMore = useCallback(() => {
    if (!loading && !loadingMore && hasMore) {
      setCurrentPage((prevPage) => {
        const nextPage = prevPage + 1;
        searchPhotos(query, nextPage, true);
        return nextPage;
      });
    }
  }, [loading, loadingMore, hasMore, query, searchPhotos]);

  // Load curated photos on initial load
  useEffect(() => {
    const loadInitialPhotos = async () => {
      try {
        setLoading(true);
        const response = await axios.get(getApiUrl('/photos'), {
          params: {
            page: 1,
            per_page: 20,
          },
        });
        const data: GalleryApiResponse = response.data;

        setPhotos(data.data);
        setHasMore(data.pagination.has_more);
      } catch (error) {
        console.error('Error fetching initial photos:', error);
        if (axios.isAxiosError(error)) {
          console.error('Axios error:', error.response?.data || error.message);
        }
      } finally {
        setLoading(false);
        setInitialLoad(false);
      }
    };

    loadInitialPhotos();
  }, []);

  // Infinite scroll with throttling
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      // Clear previous timeout
      clearTimeout(timeoutId);

      // Set new timeout to throttle scroll events
      timeoutId = setTimeout(() => {
        if (
          window.innerHeight + document.documentElement.scrollTop >=
          document.documentElement.offsetHeight - 1000
        ) {
          loadMore();
        }
      }, 100); // 100ms throttle
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [loadMore]);

  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        {/* Enhanced Animated Background */}
        <AnimatedBackground />

        <div className="relative z-10">
          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pt-6 px-6"
          >
            <div className="max-w-7xl mx-auto flex justify-end gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors duration-300 border border-white/20"
              >
                About
              </Link>
              <Link
                href="/favorites"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors duration-300 border border-white/20"
              >
                <Heart className="w-4 h-4" />
                Favorites
                {favorites.length > 0 && (
                  <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </div>
          </motion.nav>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-14 pb-16 px-6"
          >
            <div className="max-w-7xl mx-auto text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent mb-6"
              >
                Snapsea
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-white/70 mb-12 max-w-2xl mx-auto"
              >
                Browse a global library of photography—fresh, curated, and fast.
              </motion.p>

              <SearchInput
                value={query}
                onChange={setQuery}
                onSubmit={handleSearch}
                placeholder="Search for photos..."
              />
            </div>
          </motion.header>

          {/* Main content */}
          <main className="px-6 pb-20">
            <div className="max-w-7xl mx-auto">
              {initialLoad ? (
                <PhotoGrid
                  photos={[]}
                  loading={true}
                  onImageClick={handleImageClick}
                  onImageLoad={handleImageLoad}
                />
              ) : (
                <>
                  {loading ? (
                    <PhotoGrid
                      photos={[]}
                      loading={true}
                      onImageClick={handleImageClick}
                      onImageLoad={handleImageLoad}
                    />
                  ) : (
                    <>
                      <PhotoGrid
                        photos={photos}
                        loading={false}
                        onImageClick={handleImageClick}
                        onImageLoad={handleImageLoad}
                      />
                      {loadingMore && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-8">
                          {Array.from({ length: 8 }).map((_, i) => (
                            <motion.div
                              key={`loading-${i}`}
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
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-cyan-400/20 to-blue-600/20 animate-pulse" />

                                <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

                                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                                  <div className="w-12 h-12 mb-3 rounded-full bg-white/10 flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                  </div>

                                  <div className="text-white/60 text-xs mb-2">
                                    Loading more...
                                  </div>
                                </div>

                                <div className="absolute top-4 right-4 flex gap-2">
                                  <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
                                </div>
                                <div className="absolute top-4 right-14 flex gap-2">
                                  <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </main>
        </div>

        <FloatingActionButton />

        {/* Advanced Modal */}
        <AdvancedModal
          photo={selectedPhoto}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </>
  );
}
