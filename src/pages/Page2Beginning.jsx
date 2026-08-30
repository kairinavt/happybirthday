import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart } from 'lucide-react';
import { config } from '../data/config';

export const Page2Beginning = () => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="paper-card p-6 sm:p-10 rounded-xl relative paper-texture overflow-hidden"
      >
        {/* Washi Tape */}
        <div className="washi-tape washi-tape-top-left"></div>

        {/* Chapter Label */}
        <div className="flex items-center justify-between border-b border-[#F5EBE0] pb-3 mb-6">
          <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
            {config.beginning.chapter}
          </span>
          <div className="flex items-center gap-1 text-xs text-[#A08276]">
            <Calendar size={14} />
            <span>{config.beginning.date}</span>
          </div>
        </div>

        {/* Main Title */}
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mb-6 text-center">
          {config.beginning.title}
        </h2>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Text Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4 text-center md:text-left"
          >
            <p className="text-base text-[#6D4C41] leading-relaxed font-sans">
              {config.beginning.description}
            </p>
            <div className="pt-2 flex items-center justify-center md:justify-start gap-2 text-[#E56B6F] font-handwritten text-xl">
              <Heart size={18} fill="#E56B6F" />
              <span>Nơi hành trình tình yêu bắt đầu...</span>
            </div>
          </motion.div>

          {/* Polaroid Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="polaroid-frame max-w-[260px] mx-auto"
          >
            <div className="aspect-[4/3] bg-[#FAF6F0] rounded overflow-hidden mb-3">
              <img
                src={config.beginning.photo}
                alt="The Beginning"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800';
                }}
              />
            </div>
            <p className="font-handwritten text-center text-[#6D4C41] text-lg font-semibold">
              {config.beginning.caption}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
