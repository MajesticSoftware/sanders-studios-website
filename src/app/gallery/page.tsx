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
    id: 'production',
    title: 'Production',
    description: 'Film, photo, and creative productions',
    images: [
      { id: 11, title: 'Production Ready', description: 'Film and photo shoot space', image: '/images/140a7a_de107f9e93314bf88b87ce237000cae1_mv2_d_5184_3456_s_4_2.jpg' },
      { id: 12, title: 'Creative Space', description: 'Brooklyn creative environment', image: '/images/140a7a_6adf1dd32d7a4824ac21d379fa3497e8_mv2.png' },
    ],
  },
];

// Events section with tabs
const eventsTabs = [
  {
    id: 'general',
    label: 'General Events',
    images: [
      { id: 9, title: 'Event Space', description: 'Ready for your special occasion', image: '/images/140a7a_861389651f0848ecae550515589f4dcc_mv2_d_3121_2341_s_2.jpg' },
      { id: 10, title: 'Venue Setup', description: 'Professional event configuration', image: '/images/140a7a_b526ef76f7324211925931a58378869d_mv2_d_3264_2448_s_4_2.jpg' },
    ],
  },
  {
    id: 'pitch-competition',
    label: 'Student Pitch Competition',
    images: [
      { id: 13, title: 'Competition Kickoff', description: 'Students gather for the pitch event', image: '/SandersStudioPitchCompetition/DSCF3446.JPG' },
      { id: 14, title: 'Presentation Time', description: 'Entrepreneurs share their ideas', image: '/SandersStudioPitchCompetition/DSCF3499.jpg' },
      { id: 15, title: 'Engaged Audience', description: 'Attendees listening to pitches', image: '/SandersStudioPitchCompetition/DSCF3526.JPG' },
      { id: 16, title: 'Pitch Session', description: 'Students presenting their ventures', image: '/SandersStudioPitchCompetition/DSCF3544.JPG' },
      { id: 17, title: 'Panel Discussion', description: 'Judges and participants in discussion', image: '/SandersStudioPitchCompetition/DSCF3642.JPG' },
      { id: 18, title: 'Networking Moment', description: 'Building connections at the event', image: '/SandersStudioPitchCompetition/DSCF3651.JPG' },
      { id: 19, title: 'Q&A Session', description: 'Questions from the audience', image: '/SandersStudioPitchCompetition/DSCF3692.jpg' },
      { id: 20, title: 'Team Collaboration', description: 'Groups working together', image: '/SandersStudioPitchCompetition/DSCF3705.JPG' },
      { id: 21, title: 'Event Highlights', description: 'Capturing the energy of the competition', image: '/SandersStudioPitchCompetition/DSCF3709.JPG' },
      { id: 22, title: 'Finalist Presentations', description: 'Top teams making their final pitches', image: '/SandersStudioPitchCompetition/DSCF3711.JPG' },
      { id: 23, title: 'Award Ceremony', description: 'Recognizing outstanding entrepreneurs', image: '/SandersStudioPitchCompetition/DSCF3718.JPG' },
      { id: 24, title: 'Celebration', description: 'Winners celebrating their success', image: '/SandersStudioPitchCompetition/DSCF3721.JPG' },
    ],
  },
  {
    id: 'jack-jill-holiday',
    label: 'Jack & Jill Brooklyn Holiday Party',
    images: [
      { id: 25, title: 'Party Kickoff', description: 'Guests arriving at the holiday celebration', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-1.jpg' },
      { id: 26, title: 'Holiday Festivities', description: 'Celebrating the season together', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-2.jpg' },
      { id: 27, title: 'Group Gathering', description: 'Friends enjoying the party', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-5.jpg' },
      { id: 28, title: 'Party Moments', description: 'Capturing the fun', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-10.jpg' },
      { id: 29, title: 'Dance Floor', description: 'Teens having a blast', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-18.jpg' },
      { id: 30, title: 'Holiday Cheer', description: 'Spreading joy and laughter', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-25.jpg' },
      { id: 31, title: 'Party Vibes', description: 'The energy of the celebration', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-52.jpg' },
      { id: 32, title: 'Group Photo', description: 'Memorable moments with friends', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-61.jpg' },
      { id: 33, title: 'Celebration Time', description: 'Holiday party in full swing', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-78.jpg' },
      { id: 34, title: 'Fun Moments', description: 'Creating lasting memories', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-102.jpg' },
      { id: 35, title: 'Party Highlights', description: 'Best moments of the night', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-110.jpg' },
      { id: 36, title: 'Holiday Spirit', description: 'Celebrating in style', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-128.jpg' },
      { id: 37, title: 'Teen Celebration', description: 'Youth enjoying the festivities', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-168.jpg' },
      { id: 38, title: 'Grand Finale', description: 'Wrapping up an amazing night', image: '/Jack&JillBrooklynHolidayParty/JJBKHolidayTeenParty-247.jpg' },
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
  const [activeEventTab, setActiveEventTab] = useState(eventsTabs[0].id);
  const activeEventImages = eventsTabs.find(tab => tab.id === activeEventTab)?.images || eventsTabs[0].images;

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
            {/* Studios Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {gallerySections[0].title}
                </h2>
                <p className="text-gray-400">{gallerySections[0].description}</p>
              </div>
              <Slideshow images={gallerySections[0].images} autoPlayInterval={5000} />
            </motion.div>

            {/* Events Section with Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Events
                </h2>
                <p className="text-gray-400 mb-6">Memorable occasions hosted at Sanders Studios</p>
                
                {/* Event Tabs */}
                <div className="flex flex-wrap gap-2">
                  {eventsTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveEventTab(tab.id)}
                      className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                        activeEventTab === tab.id
                          ? 'bg-brass text-white'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEventTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Slideshow images={activeEventImages} autoPlayInterval={5500} />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Production Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {gallerySections[1].title}
                </h2>
                <p className="text-gray-400">{gallerySections[1].description}</p>
              </div>
              <Slideshow images={gallerySections[1].images} autoPlayInterval={6000} />
            </motion.div>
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
