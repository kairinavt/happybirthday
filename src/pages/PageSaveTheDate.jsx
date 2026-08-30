import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Bell, Sparkles, MapPin, Clock, Navigation } from 'lucide-react';
import { config } from '../data/config';

export const PageSaveTheDate = () => {
  const { saveTheDate } = config;

  // Calendar grid simulation for September 2026 (starts on Tuesday = day index 2)
  const daysInMonth = 30; // Sep has 30 days
  const startDayOffset = 2; // Tue
  const calendarDays = [];

  for (let i = 0; i < startDayOffset; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 flex flex-col justify-center min-h-[480px]">
      <div className="text-center mb-6">
        <span className="text-xs uppercase font-bold tracking-widest text-[#E56B6F]">
          Chương {saveTheDate.chapter}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-handwritten text-[#6D4C41] mt-1 flex items-center justify-center gap-2">
          <Sparkles size={24} className="text-[#E56B6F]" />
          <span>{saveTheDate.title}</span>
          <Sparkles size={24} className="text-[#E56B6F]" />
        </h2>
        <p className="text-xs text-[#A08276] mt-1">
          {saveTheDate.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Calendar Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -1 }}
          transition={{ duration: 0.5 }}
          className="paper-card p-5 sm:p-6 rounded-2xl relative paper-texture shadow-book border-2 border-[#F5EBE0]"
        >
          <div className="washi-tape washi-tape-center-top"></div>

          {/* Calendar Header */}
          <div className="bg-[#E56B6F] text-white p-3 rounded-xl text-center mb-4 shadow-sm">
            <span className="text-xs font-bold tracking-widest uppercase block opacity-90">
              {saveTheDate.year}
            </span>
            <h3 className="font-handwritten text-2xl font-bold">
              {saveTheDate.month}
            </h3>
          </div>

          {/* Calendar Day-of-week Labels */}
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#A08276] mb-2 border-b border-[#F5EBE0] pb-2">
            <span>T2</span>
            <span>T3</span>
            <span>T4</span>
            <span>T5</span>
            <span>T6</span>
            <span>T7</span>
            <span>CN</span>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-[#6D4C41]">
            {calendarDays.map((day, idx) => {
              if (!day) {
                return <div key={idx} className="h-7"></div>;
              }
              const isTargetDay = String(day) === String(saveTheDate.day);
              return (
                <div
                  key={idx}
                  className="h-7 flex items-center justify-center relative"
                >
                  {isTargetDay ? (
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-7 h-7 rounded-full bg-[#E56B6F] text-white flex items-center justify-center shadow-md relative z-10 font-black text-sm"
                    >
                      {day}
                      <Heart
                        size={10}
                        fill="white"
                        className="absolute -top-1 -right-1 text-white"
                      />
                    </motion.div>
                  ) : (
                    <span className="opacity-80">{day}</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Big Date Highlight */}
          <div className="mt-4 pt-3 border-t border-[#F5EBE0] text-center">
            <span className="text-xl font-bold font-handwritten text-[#E56B6F] tracking-widest bg-[#FCE7F0] px-4 py-1 rounded-full inline-block">
              {saveTheDate.fullDate}
            </span>
          </div>
        </motion.div>

        {/* Side Section: Location Details & Polaroid */}
        <motion.div
          initial={{ opacity: 0, x: 20, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-4"
        >
          {/* Polaroid Photo */}
          {saveTheDate.photo && (
            <div className="polaroid-frame bg-white w-48 sm:w-52 shadow-lg relative">
              <div className="washi-tape washi-tape-top-right"></div>
              <div className="aspect-[4/3] bg-[#FAF6F0] rounded overflow-hidden mb-2">
                <img
                  src={saveTheDate.photo}
                  alt="Save The Date"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800';
                  }}
                />
              </div>
              <p className="font-handwritten text-center text-[#6D4C41] text-xs font-bold">
                Save Our Special Date ♡
              </p>
            </div>
          )}

          {/* Dating Location & Time Card */}
          <div className="paper-card p-4 rounded-xl w-full max-w-xs paper-texture text-left space-y-2 border border-[#F5EBE0]">
            <div className="flex items-center justify-between border-b border-[#F5EBE0] pb-1.5">
              <div className="flex items-center gap-1.5 text-[#E56B6F] font-bold text-xs">
                <Bell size={14} />
                <span>Hẹn Hò Sinh Nhật ♡</span>
              </div>
            </div>

            {/* Time */}
            {saveTheDate.time && (
              <div className="flex items-start gap-2 text-xs text-[#6D4C41]">
                <Clock size={14} className="text-[#E56B6F] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Thời gian:</span>
                  <span>{saveTheDate.time}</span>
                </div>
              </div>
            )}

            {/* Location & Address */}
            {saveTheDate.location && (
              <div className="flex items-start gap-2 text-xs text-[#6D4C41]">
                <MapPin size={14} className="text-[#E56B6F] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <span className="font-bold block">Địa điểm hẹn hò:</span>
                  <span className="font-bold text-[#E56B6F] text-sm block">{saveTheDate.location}</span>

                  {saveTheDate.mapUrl && (
                    <a
                      href={saveTheDate.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 w-full py-1.5 px-3 bg-[#E56B6F] hover:bg-[#d45a5e] text-white font-bold text-xs rounded-full transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <Navigation size={12} />
                      <span>Xem chỉ đường trên Google Maps 📍</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Cute Note */}
            {saveTheDate.note && (
              <p className="text-[11px] text-[#A08276] pt-1.5 border-t border-[#F5EBE0] italic text-center">
                {saveTheDate.note}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
