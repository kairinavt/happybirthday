import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Heart } from 'lucide-react';
import { config } from '../data/config';

export const Page10Final = ({ onReplay }) => {
  return (
    <div className="w-full max-w-md mx-auto p-4 sm:p-6 flex flex-col items-center justify-center min-h-[480px] text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="paper-card p-8 sm:p-10 rounded-2xl paper-texture shadow-book w-full flex flex-col items-center justify-between border-4 border-[#F5EBE0]"
      >
        <div className="w-12 h-12 rounded-full bg-[#FCE7F0] flex items-center justify-center text-[#E56B6F] mb-6">
          <Heart size={24} fill="#E56B6F" />
        </div>

        <div className="space-y-4 my-auto">
          <h2 className="text-3xl font-bold font-handwritten text-[#6D4C41] leading-tight">
            {config.final.quote}
          </h2>
          <p className="text-lg font-handwritten text-[#E56B6F]">
            {config.final.subQuote}
          </p>

          <div className="w-16 h-0.5 bg-[#F7C5D9] mx-auto my-4"></div>

          <p className="text-xs tracking-widest uppercase font-semibold text-[#A08276]">
            {config.final.comingNext}
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReplay}
          className="mt-8 px-8 py-3 bg-[#E56B6F] hover:bg-[#d45a5e] text-white font-bold text-sm rounded-full shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw size={16} />
          <span>{config.final.replayButton}</span>
        </motion.button>
      </motion.div>
    </div>
  );
};
