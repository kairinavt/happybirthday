import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config';

export const Page3Memories = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <div className="text-center mb-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
          Chương 02
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mt-1">
          Những Kỷ Niệm Ngọt Ngào ♡
        </h2>
        <p className="text-xs text-[#A08276] mt-1">
          Những mảnh ghép ký ức đáng nhớ mà anh luôn trân trọng
        </p>
      </div>

      {/* Scrapbook Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
        {config.memories.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: item.rotation || 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="polaroid-frame relative bg-white"
          >
            {/* Washi Tape Decor on Card */}
            <div className={`washi-tape ${index % 2 === 0 ? 'washi-tape-top-left' : 'washi-tape-top-right'}`} />

            {/* Photo Container */}
            <div className="aspect-[4/3] bg-[#FAF6F0] rounded overflow-hidden mb-3">
              <img
                src={item.photo}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800';
                }}
              />
            </div>

            {/* Content Details */}
            <div className="text-center px-1">
              <span className="text-[11px] font-bold text-[#E56B6F] tracking-wide uppercase bg-[#FCE7F0] px-2 py-0.5 rounded-full inline-block mb-1">
                {item.date}
              </span>
              <h3 className="font-handwritten text-xl font-bold text-[#6D4C41] mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#6D4C41]/80 leading-relaxed line-clamp-3">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
