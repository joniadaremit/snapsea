'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function PexelsAttribution() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="fixed bottom-6 left-6 z-40"
    >
      <Link
        href="https://www.pexels.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full text-white/80 hover:text-white hover:bg-black/70 transition-all duration-300 border border-white/20 text-sm"
      >
        <span>Powered by</span>
        <span className="font-semibold text-green-400">Pexels</span>
      </Link>
    </motion.div>
  );
}
