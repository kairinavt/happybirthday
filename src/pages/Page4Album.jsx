import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Heart } from 'lucide-react';
import { config } from '../data/config';
import { soundFX } from '../utils/soundFX';

export const Page4Album = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const openLightbox = (photo) => {
    soundFX.playClick();
    setSelectedPhoto(photo);
  };

  const closeLightbox = () => {
    soundFX.playClick();
    setSelectedPhoto(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <div className="text-center mb-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
          Chương 03
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mt-1">
          Album Ảnh Kỷ Niệm ♡
        </h2>
        <p className="text-xs text-[#A08276] mt-1">
          Nhấp vào từng bức ảnh để lật giở lại ký ức nha!
        </p>
      </div>

      {/* Grid of Polaroid Gallery Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        {config.photoAlbum.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -6, scale: 1.03 }}
            onClick={() => openLightbox(photo)}
            className="polaroid-frame bg-white cursor-pointer group relative"
          >
            <div className="aspect-square bg-[#FAF6F0] rounded overflow-hidden relative mb-2">
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800';
                }}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ZoomIn size={24} />
              </div>
            </div>
            <p className="font-handwritten text-center text-[#6D4C41] text-sm truncate font-semibold">
              {photo.caption}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="polaroid-frame max-w-md w-full bg-white p-4 sm:p-6 rounded-lg relative paper-texture shadow-2xl"
            >
              <button
                onClick={closeLightbox}
                className="absolute top-2 right-2 p-2 bg-[#FCE7F0] text-[#E56B6F] rounded-full hover:bg-[#E56B6F] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="aspect-[4/3] bg-[#FAF6F0] rounded overflow-hidden mb-4 mt-2">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center">
                <span className="text-xs text-[#A08276] font-semibold bg-[#F5EBE0] px-2.5 py-0.5 rounded-full inline-block mb-2">
                  {selectedPhoto.date}
                </span>
                <h3 className="font-handwritten text-2xl text-[#6D4C41] font-bold flex items-center justify-center gap-1">
                  <span>{selectedPhoto.caption}</span>
                  <Heart size={16} fill="#E56B6F" className="text-[#E56B6F]" />
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
