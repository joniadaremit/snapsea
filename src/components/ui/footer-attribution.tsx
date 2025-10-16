'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, Camera } from 'lucide-react';

export function FooterAttribution() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="relative z-10 mt-20 py-12 px-6 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Camera className="w-6 h-6 text-green-400" />
            <span className="text-white/80 text-lg">Photos provided by</span>
            <Link
              href="https://www.pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 backdrop-blur-md rounded-full text-green-400 hover:text-green-300 hover:bg-green-500/30 transition-all duration-300 border border-green-500/30 font-semibold"
            >
              Pexels
              <ExternalLink className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-white/60 text-sm max-w-2xl mx-auto"
          >
            All photos are provided by talented photographers on Pexels and are
            free to use under the{' '}
            <Link
              href="https://www.pexels.com/license/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 underline"
            >
              Pexels License
            </Link>
            . Support the photographers by visiting their profiles.
          </motion.p>
        </div>
      </div>
    </motion.footer>
  );
}
