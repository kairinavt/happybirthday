import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export const BackgroundEffects = () => {
  // Generate random ambient elements
  const floatingElements = useMemo(() => {
    const items = [];
    const symbols = ['♡', '✦', '✿', '⋆', '💕'];
    for (let i = 0; i < 18; i++) {
      items.push({
        id: i,
        symbol: symbols[i % symbols.length],
        left: `${Math.random() * 95}%`,
        size: Math.random() * 14 + 10,
        duration: Math.random() * 12 + 10,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.25 + 0.1,
      });
    }
    return items;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Soft Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-vignette opacity-40" />

      {/* Floating Ambient Elements */}
      {floatingElements.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-pastelPink-dark"
          style={{
            left: item.left,
            bottom: '-40px',
            fontSize: `${item.size}px`,
            opacity: item.opacity,
          }}
          animate={{
            y: ['0vh', '-110vh'],
            x: [0, Math.random() * 40 - 20, 0],
            rotate: [0, 45, -45, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'linear',
          }}
        >
          {item.symbol}
        </motion.div>
      ))}
    </div>
  );
};
