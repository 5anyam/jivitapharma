'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const SLIDES = [
  {
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/gallery/banner/1716181336.png',
    alt: 'Jivita Pharma Banner 1',
  },
  {
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/gallery/banner/1716181330.png',
    alt: 'Jivita Pharma Banner 2',
  },
  {
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/gallery/banner/1716181325.png',
    alt: 'Jivita Pharma Banner 3',
  },
  {
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/gallery/banner/1716181319.png',
    alt: 'Jivita Pharma Banner 4',
  },
  {
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/gallery/banner/1716181314.png',
    alt: 'Jivita Pharma Banner 5',
  },
  {
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/gallery/banner/1716181302.png',
    alt: 'Jivita Pharma Banner 6',
  },
];

export default function HomeBanner() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent(c => (c + 1) % SLIDES.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/5', minHeight: 220 }}>
      {/* Track */}
      <div
        className="banner-track h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {SLIDES.map((s, i) => (
          <div key={i} className="banner-slide h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.img}
              alt={s.alt}
              className="w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-colors z-10"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-colors z-10"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all ${i === current ? 'w-6 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/75'}`}
          />
        ))}
      </div>
    </div>
  );
}
