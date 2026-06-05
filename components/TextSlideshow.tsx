'use client';
import { useState, useEffect } from 'react';

interface TextSlideshowProps {
  slides: string[];
}

export default function TextSlideshow({ slides }: TextSlideshowProps) {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    if (!slides || slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [slides]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="text-center mx-auto max-w-xl px-6 py-4 border-4 border-border rounded-md shadow-md mt-5">
      <h2
        key={currentSlide}
        className="text-lg md:text-2xl font-semibold text-foreground transition-all duration-500 ease-in-out"
      >
        {slides[currentSlide]}
      </h2>
    </div>
  );
}
