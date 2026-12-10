import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SafeImage from './common/SafeImage';

export interface CarouselImage {
  /** Image source URL. */
  src: string;
  /** Accessible alt text for the image. */
  alt: string;
}

export interface ImageCarouselProps {
  /** Slides to cycle through. One image is shown at a time. */
  images: CarouselImage[];
  /** Autoplay interval in milliseconds. Defaults to 3500 (3.5s). */
  intervalMs?: number;
  /** Optional aria-label for the carousel region. */
  ariaLabel?: string;
  /**
   * When true, the carousel (frame + dots) stretches to the height of its
   * parent on lg+ screens. Below lg it keeps a 16:9 frame.
   */
  fillHeight?: boolean;
  /**
   * 'cover'   – fills the frame, may crop edges (default, original behaviour).
   * 'contain' – never crops; the empty space is filled with a soft blurred
   *             copy of the same image so the frame always looks full.
   */
  fit?: 'cover' | 'contain';
}

/**
 * Automatic image carousel with fade transitions, manual prev/next controls,
 * slide indicators (dots), and hover-to-pause behaviour.
 */
const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  intervalMs = 3500,
  ariaLabel = 'Image carousel',
  fillHeight = false,
  fit = 'cover',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasMultiple = images.length > 1;

  const goTo = useCallback((index: number) => {
    setCurrentIndex(((index % images.length) + images.length) % images.length);
  }, [images.length]);

  // Autoplay advance – does NOT pause autoplay.
  const advance = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const nextSlide = useCallback(() => {
    goTo(currentIndex + 1);
    setIsPlaying(false);
  }, [currentIndex, goTo]);

  const prevSlide = useCallback(() => {
    goTo(currentIndex - 1);
    setIsPlaying(false);
  }, [currentIndex, goTo]);

  // Autoplay with proper interval cleanup to prevent memory leaks.
  useEffect(() => {
    if (!isPlaying || !hasMultiple) return;
    intervalRef.current = setInterval(advance, intervalMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, hasMultiple, intervalMs, advance]);

  const current = images[currentIndex];

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`relative flex w-full flex-col ${fillHeight ? 'lg:h-full' : ''}`}
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Frame: fixed 16:9 on small screens, grows to fill the column on lg+ */}
      <div
        className={`relative isolate w-full aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm dark:border-gray-700 dark:bg-gray-800/60 ${
          fillHeight ? 'lg:aspect-auto lg:min-h-[22rem] lg:flex-1' : ''
        }`}
      >
        <AnimatePresence initial={false}>
          {current && (
            <motion.div
              key={current.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {fit === 'contain' && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 scale-125 bg-cover bg-center opacity-60 blur-2xl"
                  style={{ backgroundImage: `url("${current.src}")` }}
                />
              )}
              <SafeImage
                src={current.src}
                alt={current.alt}
                className={`relative h-full w-full ${
                  fit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
                decoding="async"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Manual navigation controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={prevSlide}
              className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/90 shadow-md transition-all hover:bg-white hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800/90"
            >
              <ChevronLeft className="h-4 w-4 text-gray-700 dark:text-gray-200" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={nextSlide}
              className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/90 shadow-md transition-all hover:bg-white hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800/90"
            >
              <ChevronRight className="h-4 w-4 text-gray-700 dark:text-gray-200" />
            </button>
          </>
        )}
      </div>

      {/* Slide indicators (dots) */}
      {hasMultiple && (
        <div className="mt-4 flex shrink-0 justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              onClick={() => {
                goTo(index);
                setIsPlaying(false);
              }}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-600 ${
                index === currentIndex
                  ? 'w-6 bg-brand-600'
                  : 'w-2 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;