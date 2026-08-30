import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export const Page0Loading = ({ onLoaded }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoaded();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF6F0] text-[#6D4C41]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.2, 1], opacity: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="text-6xl text-[#E56B6F] mb-4"
      >
        ♡
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-handwritten text-2xl text-[#6D4C41]"
      >
        A little surprise for you...
      </motion.p>
    </div>
  );
};
