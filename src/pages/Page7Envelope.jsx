import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { config } from '../data/config';
import { soundFX } from '../utils/soundFX';

export const Page7Envelope = ({ onOpenLetter }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    soundFX.playEnvelopeOpen();
    setIsOpen(true);
    setTimeout(() => {
      onOpenLetter();
    }, 1200);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 sm:p-6 flex flex-col items-center justify-center min-h-[480px] text-center">
      <div className="mb-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
          Chương 06
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mt-1">
          Bức Thư Tình Dành Riêng Cho Em ♡
        </h2>
        <p className="text-xs text-[#A08276] mt-1">
          Một lời nhắn gửi chân thành từ đáy lòng anh
        </p>
      </div>

      {/* Envelope Outer Frame */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleOpen}
        className="relative w-full max-w-sm aspect-[4/3] bg-[#F5EBE0] rounded-2xl shadow-letter p-6 flex flex-col items-center justify-center cursor-pointer overflow-hidden border-2 border-[#E8DFD8]"
      >
        {/* Envelope Top Flap Simulation */}
        <motion.div
          animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 20 }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 h-1/2 bg-[#E8DFD8] origin-top border-b border-[#D5C7BC] flex items-center justify-center"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        >
          {/* Wax Seal */}
          <div className="w-10 h-10 rounded-full bg-[#E56B6F] shadow-md flex items-center justify-center text-white -mt-6">
            <Heart size={18} fill="white" />
          </div>
        </motion.div>

        {/* Letter Preview Sliding Out */}
        <motion.div
          animate={isOpen ? { y: -60, opacity: 1 } : { y: 0, opacity: 0.9 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-4/5 h-3/4 bg-[#FFFDF9] rounded-lg shadow-md p-4 flex flex-col items-center justify-center paper-texture border border-[#F5EBE0] z-10"
        >
          <Mail size={36} className="text-[#E56B6F] mb-2" />
          <h3 className="font-handwritten text-2xl font-bold text-[#6D4C41]">
            {config.letter.envelopeTitle}
          </h3>
          <button className="mt-3 px-5 py-2 bg-[#FCE7F0] text-[#E56B6F] hover:bg-[#E56B6F] hover:text-white font-bold text-xs rounded-full transition-colors flex items-center gap-1">
            <span>{isOpen ? 'Đang mở thư nè...' : config.letter.envelopeButton}</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};
