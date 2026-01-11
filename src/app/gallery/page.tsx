'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  { id: 1, category: 'studio', title: 'Studio One - Industrial Space', description: 'Exposed brick and ambient lighting', image: '/images/86bc9b_b1bd3ee09c7740e1b410fea1977a5c87_mv2.jpg' },
  { id: 2, category: 'studio', title: 'Studio One - Windows', description: 'Banks of industrial windows', image: '/images/86bc9b_f350280565e3457dba045f18b531e223_mv2.jpg' },
  { id: 3, category: 'studio', title: 'Studio Two - Loft View', description: 'High ceilings and modern aesthetics', image: '/images/86bc9b_78055b914e524e82834566fc74a9bd34_mv2.jpg' },
  { id: 4, category: 'studio', title: 'Studio Two - Clean Space', description: 'White exposed brick details', image: '/images/86bc9b_23c6aa45002f426baa26ff9b2452031d_mv2.jpg' },
  { id: 5, category: 'studio', title: 'Studio Three - Skylight', description: 'Natural light flooding the space', image: '/images/95b1a3_e2f9563375e64d329b042c99473db383_mv2.jpg' },
  { id: 6, category: 'studio', title: 'Studio Three - Open Floor', description: 'Massive open production space', image: '/images/95b1a3_ab90d8f50d8142a8a19ade05ee2b5706_mv2.jpg' },
  { id: 7, category: 'studio', title: 'Studio Four - Raw Industrial', description: 'Raw character and charm', image: '/images/95b1a3_25c1d6803ca146178aace2ca143b2afe_mv2_d_5184_3456_s_4_2.jpg' },
  { id: 8, category: 'studio', title: 'Studio Four - Versatile', description: 'Endless creative possibilities', image: '/images/95b1a3_b370fee1cbfa4351a483691e5fea21ee_mv2_d_5184_3456_s_4_2.jpg' },
  { id: 9, category: 'events', title: 'Event Space', description: 'Ready for your special occasion', image: '/images/140a7a_861389651f0848ecae550515589f4dcc_mv2_d_3121_2341_s_2.jpg' },
  { id: 10, category: 'events', title: 'Venue Setup', description: 'Professional event configuration', image: '/images/140a7a_b526ef76f7324211925931a58378869d_mv2_d_3264_2448_s_4_2.jpg' },
  { id: 11, category: 'production', title: 'Production Ready', description: 'Film and photo shoot space', image: '/images/140a7a_de107f9e93314bf88b87ce237000cae1_mv2_d_5184_3456_s_4_2.jpg' },
  { id: 12, category: 'production', title: 'Creative Space', description: 'Brooklyn creative environment', image: '/images/140a7a_6adf1dd32d7a4824ac21d379fa3497e8_mv2.png' },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'studio', label: 'Studios' },
  { id: 'events', label: 'Events' },
  { id: 'production', label: 'Production' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    if (direction === 'prev') {
      const newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
      setSelectedImage(filteredImages[newIndex].id);
    } else {
      const newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
      setSelectedImage(filteredImages[newIndex].id);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore our spaces and see how others have transformed Sanders Studios 
              for their unique events and productions.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedImage(image.id)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden glass-card">
                    <Image
                      src={image.image}
                      alt={image.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <h3 className="text-white font-semibold">{image.title}</h3>
                      <p className="text-gray-300 text-sm">{image.description}</p>
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-black/50 text-white capitalize">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
            >
              <X size={32} />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
              className="absolute left-4 p-2 text-white/70 hover:text-white transition-colors z-10"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
              className="absolute right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
            >
              <ChevronRight size={40} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              {(() => {
                const image = galleryImages.find(img => img.id === selectedImage);
                if (!image) return null;
                return (
                  <div className="glass-card rounded-3xl overflow-hidden">
                    <div className="relative aspect-video">
                      <Image
                        src={image.image}
                        alt={image.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h2 className="text-2xl font-bold text-white mb-2">{image.title}</h2>
                      <p className="text-gray-400">{image.description}</p>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-t from-orange-500/10 to-transparent">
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
              className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
            >
              Get Started
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
