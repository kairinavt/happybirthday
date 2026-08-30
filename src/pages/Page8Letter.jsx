import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { config } from '../data/config';

export const Page8Letter = () => {
  const photoUrl = config.letter.photo || '/src/images/Untitled.jpeg';

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="paper-card p-6 sm:p-10 rounded-xl relative paper-texture notebook-lines shadow-letter"
      >
        {/* Washi Tape Decor */}
        <div className="washi-tape washi-tape-center-top"></div>

        {/* Salutation */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold font-handwritten text-[#E56B6F] mb-4"
        >
          {config.letter.salutation}
        </motion.h2>

        {/* Letter Paragraphs */}
        <div className="space-y-4 text-base sm:text-lg font-handwritten text-[#6D4C41] leading-relaxed">
          {config.letter.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.2 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Bottom Section: Polaroid at Bottom Left & Signature at Bottom Right */}
        <div className="mt-8 pt-4 flex flex-col-reverse sm:flex-row items-center sm:items-end justify-between gap-6 relative">
          {/* Polaroid Photo positioned at the bottom left corner as requested */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8, y: 15 }}
            animate={{ opacity: 1, scale: 1, rotate: -4, y: 0 }}
            transition={{ delay: 0.7, type: 'spring' }}
            className="polaroid-frame bg-white w-44 sm:w-48 shadow-lg relative flex-shrink-0 sm:-ml-4 sm:-mb-4 z-10"
          >
            <div className="washi-tape washi-tape-top-left"></div>
            <div className="aspect-[4/3] bg-[#FAF6F0] rounded overflow-hidden mb-1.5">
              <img
                src={photoUrl}
                alt="Ai hồi nhỏ đây ta =))"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/src/images/Untitled.jpeg';
                }}
              />
            </div>
            <p className="font-handwritten text-center text-[#6D4C41] text-xs font-bold">
              Bạn nhỏ đáng yêu nào đây ta♡
            </p>
          </motion.div>

          {/* Sign-off at bottom right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-right font-handwritten sm:ml-auto self-end"
          >
            <p className="text-lg text-[#A08276]">{config.letter.closing}</p>
            <p className="text-2xl font-bold text-[#E56B6F] flex items-center justify-end gap-1 mt-1">
              <span>{config.letter.signature}</span>
              <Heart size={18} fill="#E56B6F" />
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
