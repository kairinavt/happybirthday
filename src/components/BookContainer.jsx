import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { soundFX } from '../utils/soundFX';

import { Page0Loading } from '../pages/Page0Loading';
import { Page1Cover } from '../pages/Page1Cover';
import { Page2Beginning } from '../pages/Page2Beginning';
import { Page3Memories } from '../pages/Page3Memories';
import { Page4Album } from '../pages/Page4Album';
import { Page5ThingsILove } from '../pages/Page5ThingsILove';
import { Page6Timeline } from '../pages/Page6Timeline';
import { Page7Envelope } from '../pages/Page7Envelope';
import { Page8Letter } from '../pages/Page8Letter';
import { Page9Surprise } from '../pages/Page9Surprise';
import { PageSaveTheDate } from '../pages/PageSaveTheDate';
import { Page10Final } from '../pages/Page10Final';

export const BookContainer = ({ onTriggerAudio }) => {
  const [currentPage, setCurrentPage] = useState(0); // 0: Loading, 1: Cover, ..., 11: Final
  const [direction, setDirection] = useState(1); // 1: Next, -1: Prev
  const [touchStart, setTouchStart] = useState(0);

  const totalPages = 11; // Cover (1) to Final (11)

  const goToPage = (pageNumber, dir = 1) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    soundFX.playPageFlip();
    setDirection(dir);
    setCurrentPage(pageNumber);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1, 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1, -1);
    }
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (currentPage === 0) return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextPage();
      } else if (e.key === 'ArrowLeft') {
        prevPage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  // Touch Swipe Handlers (Section 12 in rule.md)
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart || currentPage === 0) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (diff > 50) {
      // Swipe left -> Next Page
      nextPage();
    } else if (diff < -50) {
      // Swipe right -> Prev Page
      prevPage();
    }
  };

  // 3D Page Flip Motion Variants
  const pageVariants = {
    initial: (dir) => ({
      rotateY: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.95,
      transformOrigin: dir > 0 ? 'right center' : 'left center',
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 1, 0.5, 1],
      },
    },
    exit: (dir) => ({
      rotateY: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.95,
      transformOrigin: dir > 0 ? 'left center' : 'right center',
      transition: {
        duration: 0.5,
        ease: 'easeIn',
      },
    }),
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 1:
        return <Page1Cover onOpenBook={() => { onTriggerAudio(); nextPage(); }} />;
      case 2:
        return <Page2Beginning />;
      case 3:
        return <Page3Memories />;
      case 4:
        return <Page4Album />;
      case 5:
        return <Page5ThingsILove />;
      case 6:
        return <Page6Timeline />;
      case 7:
        return <Page7Envelope onOpenLetter={() => nextPage()} />;
      case 8:
        return <Page8Letter />;
      case 9:
        return <Page9Surprise />;
      case 10:
        return <PageSaveTheDate />;
      case 11:
        return <Page10Final onReplay={() => goToPage(1, -1)} />;
      default:
        return null;
    }
  };

  if (currentPage === 0) {
    return <Page0Loading onLoaded={() => setCurrentPage(1)} />;
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="min-h-screen flex flex-col items-center justify-between py-6 px-3 sm:px-6 relative book-perspective z-10"
    >
      {/* Top Header / Progress Indicator (Section 19 in rule.md) */}
      <header className="w-full max-w-2xl flex items-center justify-between py-2 px-4 bg-[#FFFDF9]/80 backdrop-blur-md rounded-full border border-[#F5EBE0] shadow-sm text-xs font-semibold text-[#6D4C41] mb-4">
        <div className="flex items-center gap-1.5 font-handwritten text-base">
          <BookOpen size={16} className="text-[#E56B6F]" />
          <span>Our Story Book</span>
        </div>
        <div>
          <span>Trang {currentPage} / {totalPages}</span>
        </div>
      </header>

      {/* Main Interactive Book Stage */}
      <main className="w-full max-w-4xl my-auto relative flex items-center justify-center min-h-[500px]">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full book-page-3d"
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Controls (Section 12 in rule.md) */}
      <footer className="w-full max-w-md flex items-center justify-between mt-6 px-4">
        <button
          onClick={prevPage}
          disabled={currentPage <= 1}
          className={`flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            currentPage <= 1
              ? 'opacity-30 cursor-not-allowed bg-gray-200 text-gray-400'
              : 'bg-[#FFFDF9] hover:bg-[#FCE7F0] text-[#6D4C41] shadow-sm border border-[#F5EBE0] active:scale-95'
          }`}
        >
          <ChevronLeft size={16} />
          <span>Trang trước</span>
        </button>

        {/* Page Dots */}
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToPage(idx + 1, idx + 1 > currentPage ? 1 : -1)}
              className={`h-2 rounded-full transition-all ${
                currentPage === idx + 1
                  ? 'w-5 bg-[#E56B6F]'
                  : 'w-2 bg-[#F7C5D9] hover:bg-[#E56B6F]/50'
              }`}
              aria-label={`Tới trang ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextPage}
          disabled={currentPage >= totalPages}
          className={`flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            currentPage >= totalPages
              ? 'opacity-30 cursor-not-allowed bg-gray-200 text-gray-400'
              : 'bg-[#E56B6F] hover:bg-[#d45a5e] text-white shadow-md active:scale-95'
          }`}
        >
          <span>Trang tiếp</span>
          <ChevronRight size={16} />
        </button>
      </footer>
    </div>
  );
};
