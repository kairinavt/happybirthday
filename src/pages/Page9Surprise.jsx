import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Gift } from 'lucide-react';
import { config } from '../data/config';
import { soundFX } from '../utils/soundFX';

export const Page9Surprise = () => {
  const [step, setStep] = useState('teaser'); // 'teaser' -> 'countdown' -> 'reveal'
  const [count, setCount] = useState(3);

  // Trigger confetti burst
  const fireConfetti = () => {
    soundFX.playSurpriseChime();

    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#E56B6F', '#FCE7F0', '#F7C5D9', '#FFFDF9', '#A08276']
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const startCountdown = () => {
    soundFX.playClick();
    setStep('countdown');
  };

  useEffect(() => {
    if (step === 'countdown') {
      if (count > 1) {
        const timer = setTimeout(() => {
          soundFX.playClick();
          setCount((prev) => prev - 1);
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setStep('reveal');
          fireConfetti();
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [step, count]);

  return (
    <div className="w-full max-w-xl mx-auto p-4 sm:p-6 flex flex-col items-center justify-center min-h-[480px] text-center">
      <AnimatePresence mode="wait">
        {step === 'teaser' && (
          <motion.div
            key="teaser"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="paper-card p-8 rounded-2xl paper-texture shadow-letter w-full flex flex-col items-center justify-center"
          >
            <Gift size={48} className="text-[#E56B6F] mb-4 animate-bounce" />
            <h2 className="text-3xl font-bold font-handwritten text-[#6D4C41] mb-2">
              {config.surprise.teaser}
            </h2>
            <p className="text-base text-[#A08276] mb-6">
              {config.surprise.subTeaser}
            </p>
            <button
              onClick={startCountdown}
              className="px-8 py-3.5 bg-[#E56B6F] hover:bg-[#d45a5e] text-white font-bold rounded-full shadow-lg transition-transform hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles size={18} />
              <span>Mở quà bất ngờ nha ♡</span>
            </button>
          </motion.div>
        )}

        {step === 'countdown' && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <span className="text-8xl font-black font-handwritten text-[#E56B6F] animate-pulse">
              {count}
            </span>
            <p className="text-sm text-[#A08276] mt-4 font-semibold">
              Chuẩn bị nè...
            </p>
          </motion.div>
        )}

        {step === 'reveal' && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="paper-card p-8 rounded-2xl paper-texture shadow-2xl w-full flex flex-col items-center border-4 border-[#FCE7F0]"
          >
            {/* Animated Cake Icon */}
            <motion.div
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="text-7xl mb-4"
            >
              🎂
            </motion.div>

            <h2 className="text-4xl sm:text-5xl font-bold font-handwritten text-[#E56B6F] mb-2 leading-tight">
              {config.surprise.title}
            </h2>
            <p className="text-2xl font-bold font-handwritten text-[#6D4C41] mb-4">
              {config.partnerName}
            </p>

            <div className="w-20 h-0.5 bg-[#F7C5D9] my-2"></div>

            <p className="text-lg font-bold text-[#E56B6F] mt-2 flex items-center justify-center gap-1">
              <Heart size={20} fill="#E56B6F" />
              <span>{config.surprise.message}</span>
              <Heart size={20} fill="#E56B6F" />
            </p>
            <p className="text-sm text-[#6D4C41] mt-3 max-w-md leading-relaxed">
              {config.surprise.wishes}
            </p>

            <button
              onClick={fireConfetti}
              className="mt-6 px-6 py-2.5 bg-[#FCE7F0] text-[#E56B6F] hover:bg-[#E56B6F] hover:text-white font-bold text-xs rounded-full transition-colors flex items-center gap-2"
            >
              <Sparkles size={14} />
              <span>Cùng ăn mừng nào 🎉</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
