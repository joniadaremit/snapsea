'use client';

import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Camera,
  Heart,
  Search,
  ExternalLink,
  Users,
  Globe,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { PexelsAttribution } from '@/components/ui/pexels-attribution';
import { FooterAttribution } from '@/components/ui/footer-attribution';

export default function AboutPage() {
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
            <div className="max-w-4xl mx-auto">
              {/* Back Button */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8"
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
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent mb-6"
                >
                  About Snapsea
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-xl text-white/70 mb-12 max-w-2xl mx-auto"
                >
                  Discover the story behind your favorite photo discovery
                  platform.
                </motion.p>
              </div>
            </div>
          </motion.header>

          {/* Main content */}
          <main className="px-6 pb-20">
            <div className="max-w-4xl mx-auto space-y-16">
              {/* What is Snapsea */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-center"
              >
                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                  <h2 className="text-3xl font-bold text-white mb-6">
                    What is Snapsea?
                  </h2>
                  <p className="text-white/80 text-lg leading-relaxed">
                    Snapsea is a modern, elegant photo discovery platform that
                    brings you the world&apos;s most beautiful photography. We
                    believe that great photos should be easily accessible,
                    beautifully presented, and inspire creativity in everyone.
                  </p>
                </div>
              </motion.section>

              {/* Features */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-white text-center mb-12">
                  Features
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <Search className="w-8 h-8 text-blue-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-3">
                      Smart Search
                    </h3>
                    <p className="text-white/70">
                      Find exactly what you&apos;re looking for with our
                      intelligent search that understands context and delivers
                      relevant results.
                    </p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <Heart className="w-8 h-8 text-red-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-3">
                      Favorites Collection
                    </h3>
                    <p className="text-white/70">
                      Save your favorite photos and build your personal
                      collection of inspiring imagery that you can access
                      anytime.
                    </p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <Zap className="w-8 h-8 text-yellow-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-3">
                      Lightning Fast
                    </h3>
                    <p className="text-white/70">
                      Experience blazing-fast loading times and smooth
                      interactions with our optimized, modern architecture.
                    </p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <Globe className="w-8 h-8 text-green-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-3">
                      Global Content
                    </h3>
                    <p className="text-white/70">
                      Access millions of high-quality photos from talented
                      photographers around the world, all in one place.
                    </p>
                  </div>
                </div>
              </motion.section>

              {/* Our Mission */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-md rounded-3xl p-8 border border-blue-500/20">
                  <Users className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-6">
                    Our Mission
                  </h2>
                  <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
                    We&apos;re on a mission to democratize access to beautiful
                    photography and support the creative community. By
                    connecting people with stunning visuals, we aim to inspire
                    creativity, spark imagination, and celebrate the art of
                    photography.
                  </p>
                </div>
              </motion.section>

              {/* Technology */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <h2 className="text-3xl font-bold text-white text-center mb-12">
                  Built with Modern Technology
                </h2>
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                  <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div>
                      <div className="text-4xl mb-4">⚛️</div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        React & Next.js
                      </h3>
                      <p className="text-white/60 text-sm">
                        Modern React framework for optimal performance
                      </p>
                    </div>
                    <div>
                      <div className="text-4xl mb-4">🎨</div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Tailwind CSS
                      </h3>
                      <p className="text-white/60 text-sm">
                        Beautiful, responsive design system
                      </p>
                    </div>
                    <div>
                      <div className="text-4xl mb-4">✨</div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Framer Motion
                      </h3>
                      <p className="text-white/60 text-sm">
                        Smooth animations and interactions
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Photo Credits */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="text-center"
              >
                <div className="bg-green-500/10 backdrop-blur-md rounded-3xl p-8 border border-green-500/20">
                  <Camera className="w-12 h-12 text-green-400 mx-auto mb-6" />
                  <h2 className="text-3xl font-bold text-white mb-6">
                    Photo Credits
                  </h2>
                  <p className="text-white/80 text-lg leading-relaxed mb-6">
                    All the beautiful photos you see on Snapsea are provided by
                    the amazing community of photographers on Pexels. We&apos;re
                    grateful for their contribution to making high-quality
                    photography accessible to everyone.
                  </p>
                  <div className="flex items-center justify-center gap-4 flex-wrap">
                    <Link
                      href="https://www.pexels.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-colors duration-300 shadow-lg"
                    >
                      Visit Pexels
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <Link
                      href="https://www.pexels.com/license/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors duration-300 border border-white/20"
                    >
                      Pexels License
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.section>

              {/* Call to Action */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-md rounded-3xl p-8 border border-purple-500/20">
                  <h2 className="text-3xl font-bold text-white mb-6">
                    Ready to Explore?
                  </h2>
                  <p className="text-white/80 text-lg mb-8">
                    Start discovering amazing photography and build your
                    collection of favorites.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg"
                  >
                    Start Exploring
                    <ArrowLeft className="w-5 h-5 rotate-180" />
                  </Link>
                </div>
              </motion.section>
            </div>
          </main>

          <FooterAttribution />
        </div>

        <PexelsAttribution />
      </div>
    </>
  );
}
