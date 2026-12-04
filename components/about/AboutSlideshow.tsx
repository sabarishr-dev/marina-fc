'use client';

import React, { useEffect, useState } from 'react';

const IMAGES = [
  '/about/about_1.jpg',
  '/about/about_2.jpg',
  '/about/about_3.jpg',
  '/about/about_4.jpg'
];

export default function AboutSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % IMAGES.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl w-full h-[450px] bg-slate-950">
      {/* Slides */}
      {IMAGES.map((src, idx) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={src}
            alt={`Marina FC training session ${idx + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

      {/* Slide Indicators */}
      <div className="absolute top-6 right-6 flex gap-1.5 z-10">
        {IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
              idx === currentIndex ? 'bg-emerald-400 w-6' : 'bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Floating Vision Box */}
      <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md z-10">
        <p className="text-sm font-bold text-emerald-400 uppercase tracking-wider">Our Core Vision</p>
        <p className="text-xs text-slate-200 mt-1">
          &quot;To grow players with strong technical ability, character, and clear pathways to competitive football at every stage.&quot;
        </p>
      </div>
    </div>
  );
}
