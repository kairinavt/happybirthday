import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { config } from '../data/config';

export const Page6Timeline = () => {
  return (
    <div className="w-full max-w-xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <div className="text-center mb-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
          Chương 05
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mt-1">
          Hành Trình Yêu Thương ♡
        </h2>
        <p className="text-xs text-[#A08276] mt-1">
          Những dấu mốc tình yêu nối dài theo thời gian
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#F7C5D9] before:via-[#E56B6F] before:to-[#F7C5D9]">
        {config.timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="relative flex flex-col items-start"
          >
            {/* Timeline Dot Icon */}
            <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-[#FFFDF9] border-2 border-[#E56B6F] flex items-center justify-center text-[#E56B6F] shadow-sm">
              {index === config.timeline.length - 1 ? (
                <Heart size={12} fill="#E56B6F" />
              ) : (
                <Sparkles size={10} />
              )}
            </div>

            {/* Content Box */}
            <div className="paper-card p-4 rounded-xl w-full">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-[#E56B6F] bg-[#FCE7F0] px-2 py-0.5 rounded-full">
                  {item.year ? `${item.year} • ${item.date}` : item.date}
                </span>
              </div>
              <h3 className="font-handwritten text-xl font-bold text-[#6D4C41]">
                {item.title}
              </h3>
              <p className="text-xs text-[#6D4C41]/80 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
