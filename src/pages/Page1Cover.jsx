import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Heart, Sparkles } from 'lucide-react';
import { config } from '../data/config';

export const Page1Cover = ({ onOpenBook }) => {
  return (
    <div className="w-full min-h-[520px] flex flex-col items-center justify-center p-6 text-center">
      {/* Book Cover Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        whileHover={{ scale: 1.02 }}
        className="relative w-full max-w-md bg-[#FFFDF9] border-8 border-[#F5EBE0] rounded-2xl p-8 sm:p-12 shadow-book paper-texture overflow-hidden flex flex-col items-center justify-between min-h-[460px]"
      >
        {/* Scrapbook Tape Decor */}
        <div className="washi-tape washi-tape-center-top"></div>
        <div className="washi-tape washi-tape-top-right"></div>

        {/* Decorative Header */}
        <div className="flex items-center gap-2 text-[#E56B6F] text-sm tracking-widest uppercase font-semibold mb-2">
          <Sparkles size={16} />
          <span>{config.cover.title}</span>
          <Sparkles size={16} />
        </div>

        {/* Book Main Title */}
        <div className="my-auto py-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FCE7F0] flex items-center justify-center text-[#E56B6F]"
          >
            <Heart size={32} fill="#E56B6F" />
          </motion.div>

          <h1 className="text-4xl sm:text-5xl font-bold font-handwritten text-[#6D4C41] mb-2 leading-tight">
            {config.cover.subtitle}
          </h1>

          <div className="w-16 h-0.5 bg-[#F7C5D9] mx-auto my-3"></div>

          <p className="text-lg font-semibold text-[#E56B6F] tracking-wide">
            Chúc Mừng Sinh Nhật
          </p>
          <p className="text-2xl font-bold font-handwritten text-[#6D4C41]">
            {config.partnerName}
          </p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenBook}
          className="w-full sm:w-auto px-8 py-3.5 bg-[#E56B6F] hover:bg-[#d45a5e] text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
        >
          <BookOpen size={20} className="group-hover:rotate-12 transition-transform" />
          <span>{config.cover.buttonText}</span>
        </motion.button>

        {/* Subtle Bottom Note */}
        <p className="text-xs text-[#A08276] mt-4 font-light italic">
          Lật từng trang sách để mở ra những ký ức ngọt ngào ♡
        </p>
      </motion.div>
    </div>
  );
};
