import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { config } from '../data/config';

export const Page5ThingsILove = () => {
  return (
    <div className="w-full max-w-xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <div className="text-center mb-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
          Chương 04
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mt-1">
          Những Điều Nho Nhỏ Anh Yêu Ở Em ♡
        </h2>
        <p className="text-xs text-[#A08276] mt-1">
          Những điều giản dị khiến tim anh luôn xao xuyến
        </p>
      </div>

      <div className="space-y-3">
        {config.thingsILove.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30, rotate: -1 }}
            animate={{ opacity: 1, x: 0, rotate: index % 2 === 0 ? 0.5 : -0.5 }}
            transition={{ delay: index * 0.25, duration: 0.5 }}
            className="paper-card p-4 rounded-xl flex items-center gap-4 hover:shadow-md transition-shadow relative overflow-hidden"
          >
            {/* Soft Number Badge */}
            <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#FCE7F0] text-[#E56B6F] font-bold text-sm flex items-center justify-center font-mono">
              0{index + 1}
            </span>

            {/* Text Content */}
            <p className="text-sm sm:text-base font-semibold text-[#6D4C41] flex-1 leading-snug">
              {item}
            </p>

            <Heart size={16} className="text-[#E56B6F] opacity-60 flex-shrink-0" fill="#F7C5D9" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
