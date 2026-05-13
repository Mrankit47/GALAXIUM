'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function EntryAnimation({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, ease: "easeOut", delay: 2.5 }} // Sync with LoadingScreen fade out
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}
