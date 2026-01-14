'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

// Gallery sections with images
const gallerySections = [
  {
    id: 'studios',
    title: 'Our Studios',
    description: 'Four unique spaces designed for creativity and production',
    images: [
      { id: 1, title: 'Studio One - Industrial Space', description: 'Exposed brick and ambient lighting', image: '/images/86bc9b_b1bd3ee09c7740e1b410fea1977a5c87_mv2.jpg' },
      { id: 2, title: 'Studio One - Windows', description: 'Banks of industrial windows', image: '/images/86bc9b_f350280565e3457dba045f18b531e223_mv2.jpg' },
      { id: 3, title: 'Studio Two - Loft View', description: 'High ceilings and modern aesthetics', image: '/images/86bc9b_78055b914e524e82834566fc74a9bd34_mv2.jpg' },
      { id: 4, title: 'Studio Two - Clean Space', description: 'White exposed brick details', image: '/images/86bc9b_23c6aa45002f426baa26ff9b2452031d_mv2.jpg' },
      { id: 5, title: 'Studio Three - Skylight', description: 'Natural light flooding the space', image: '/images/95b1a3_e2f9563375e64d329b042c99473db383_mv2.jpg' },
      { id: 6, title: 'Studio Three - Open Floor', description: 'Massive open production space', image: '/images/95b1a3_ab90d8f50d8142a8a19ade05ee2b5706_mv2.jpg' },
      { id: 7, title: 'Studio Four - Raw Industrial', description: 'Raw character and charm', image: '/images/95b1a3_25c1d6803ca146178aace2ca143b2afe_mv2_d_5184_3456_s_4_2.jpg' },
      { id: 8, title: 'Studio Four - Versatile', description: 'Endless creative possibilities', image: '/images/95b1a3_b370fee1cbfa4351a483691e5fea21ee_mv2_d_5184_3456_s_4_2.jpg' },
    ],
  },
  {
    id: 'events',
    title: 'Events',
    description: 'Memorable occasions hosted at Sanders Studios',
    images: [
      { id: 9, title: 'Event Space', description: 'Ready for your special occasion', image: '/images/140a7a_861389651f0848ecae550515589f4dcc_mv2_d_3121_2341_s_2.jpg' },
      { id: 10, title: 'Venue Setup', description: 'Professional event configuration', image: '/images/140a7a_b526ef76f7324211925931a58378869d_mv2_d_3264_2448_s_4_2.jpg' },
    ],
  },
  {
    id: 'production',
    title: 'Production',
    description: 'Film, photo, and creative productions',
    images: [
      { id: 11, title: 'Production Ready', description: 'Film and photo shoot space', image: '/images/140a7a_de107f9e93314bf88b87ce237000cae1_mv2_d_5184_3456_s_4_2.jpg' },
      { id: 12, title: 'Creative Space', description: 'Brooklyn creative environment', image: '/images/140a7a_6adf1dd32d7a4824ac21d379fa3497e8_mv2.png' },
    ],
  },
];

// Slideshow component for each section
function Slideshow({ 
  images, 
  autoPlayInterval = 5000 
}: { 
  images: typeof gallerySections[0]['images'];
  autoPlayInterval?: number;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(0);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(goToNext, autoPlayInterval);
    return () => clearInterval(interval);
  }, [isPlaying, goToNext, autoPlayInterval]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const currentImage = images[currentIndex];

  return (
    <div className="relative w-full">
      {/* Main slideshow container */}
      <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden glass-card">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0"
          >
            <Image
              src={currentImage.image}
              alt={currentImage.title}
              fill
              className="object-cover"
              priority={currentIndex === 0}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl font-bold text-white mb-2"
              >
                {currentImage.title}
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/80 text-sm md:text-base"
              >
                {currentImage.description}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        <button
          onClick={(e) => { e.stopPropagation(); goToPrev(); }}
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-brass/80 rounded-full text-white transition-all duration-300 z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); goToNext(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-brass/80 rounded-full text-white transition-all duration-300 z-10"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Play/Pause button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-brass/80 rounded-full text-white transition-all duration-300 z-10"
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>

        {/* Slide counter */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 rounded-full text-white text-sm z-10">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail navigation */}
      <div className="flex justify-center gap-2 mt-4 overflow-x-auto pb-2">
        {images.map((img, index) => (
          <button
            key={img.id}
            onClick={() => goToSlide(index)}
            className={`relative w-16 h-12 md:w-20 md:h-14 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 ${
              index === currentIndex 
                ? 'ring-2 ring-brass scale-105' 
                : 'opacity-60 hover:opacity-100'
            }`}
          >
            <Image
              src={img.image}
              alt={img.title}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Progress dots (mobile-friendly alternative) */}
      <div className="flex justify-center gap-2 mt-4 md:hidden">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-brass w-6' : 'bg-white/30'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24">
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              Explore our spaces and see how others have transformed Sanders Studios 
              for their unique events and productions.
            </p>
          </motion.div>

          {/* Gallery Sections */}
          <div className="space-y-16 md:space-y-24">
            {gallerySections.map((section, sectionIndex) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                {/* Section header */}
                <div className="mb-6 md:mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {section.title}
                  </h2>
                  <p className="text-gray-400">{section.description}</p>
                </div>

                {/* Slideshow */}
                <Slideshow 
                  images={section.images} 
                  autoPlayInterval={5000 + sectionIndex * 500} 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-t from-brass/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Want to Create Your Own Memories?
            </h2>
            <p className="text-gray-400 mb-8">
              Book Sanders Studios for your next event and add your photos to our gallery.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-brass hover:bg-brass/80 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
            >
              Get Started
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
