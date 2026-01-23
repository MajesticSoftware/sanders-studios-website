'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Maximize, Users, Sun, Building } from 'lucide-react';

const studios = [
  {
    id: 'one',
    name: 'STUDIO ONE',
    subtitle: 'The Industrial Classic',
    description: 'Situated on the first level, Studio One is a big open space featuring exposed brick walls, banks of large industrial windows and ambient lighting. Perfect for photoshoots, workshops, seminars, presentations or that very special event!',
    capacity: '150-300 persons',
    sqft: '3,500+ sq ft',
    level: 'First Floor',
    features: [
      'Exposed Brick Walls',
      'Industrial Windows',
      'Ambient Lighting',
      'Open Layout',
      'Climate Control',
      'Loading Dock Access',
    ],
    idealFor: ['Photoshoots', 'Workshops', 'Seminars', 'Presentations', 'Special Events'],
    icon: Building,
    images: [
      '/images/86bc9b_b1bd3ee09c7740e1b410fea1977a5c87_mv2.jpg',
      '/images/86bc9b_f350280565e3457dba045f18b531e223_mv2.jpg',
      '/images/86bc9b_050dfa2e82c94bfb8c2ecd75879ac238_mv2.jpg',
    ],
  },
  {
    id: 'two',
    name: 'STUDIO TWO',
    subtitle: 'The Modern Loft',
    description: 'A clean open space, Studio Two features high ceilings, exposed beams, recessed lighting, concrete floors and white exposed brick. Curate your next art exhibition, political fundraiser or poetry slam in this open loft.',
    capacity: 'Flexible Layout',
    sqft: 'Open Loft',
    level: 'Main Level',
    features: [
      'High Ceilings',
      'Exposed Beams',
      'Recessed Lighting',
      'Concrete Floors',
      'White Exposed Brick',
      'Clean Aesthetic',
    ],
    idealFor: ['Art Exhibitions', 'Corporate Events', 'Poetry Slams', 'Fundraisers', 'Gallery Shows'],
    icon: Maximize,
    images: [
      '/images/86bc9b_78055b914e524e82834566fc74a9bd34_mv2.jpg',
      '/images/86bc9b_23c6aa45002f426baa26ff9b2452031d_mv2.jpg',
    ],
  },
  {
    id: 'three',
    name: 'STUDIO THREE',
    subtitle: "The Photographer's Dream",
    description: "A photographer's dream! Step up to Studio Three! Located on the upper level of Sanders Studios. At over 7,600 square feet Studio Three features humongous skylights, idyllic lighting, high ceilings and concrete floors. Perfect for your next photo shoot, rave or music festival.",
    capacity: 'Large Events',
    sqft: '7,600+ sq ft',
    level: 'Upper Level',
    features: [
      'Humongous Skylights',
      'Natural Daylight',
      'High Ceilings',
      'Concrete Floors',
      'Massive Open Space',
      'Versatile Layout',
    ],
    idealFor: ['Photo Shoots', 'Music Videos', 'Raves', 'Festivals', 'Large Productions'],
    icon: Sun,
    images: [
      '/images/95b1a3_e2f9563375e64d329b042c99473db383_mv2.jpg',
      '/images/95b1a3_ab90d8f50d8142a8a19ade05ee2b5706_mv2.jpg',
    ],
  },
  {
    id: 'four',
    name: 'STUDIO FOUR',
    subtitle: 'The Raw Industrial',
    description: 'Studio Four has an identity all its own. At 9,200 square feet, whether a brewery, movie set or runway show for fashion week—let your imagination run wild in this raw and industrial space.',
    capacity: 'Versatile',
    sqft: '9,200 sq ft',
    level: 'Ground Level',
    features: [
      'Raw Industrial Aesthetic',
      'Unique Character',
      'Flexible Configuration',
      'Movie-Ready Space',
      'Fashion Show Capable',
      'Unlimited Potential',
    ],
    idealFor: ['Film Sets', 'Fashion Shows', 'Pop-Up Events', 'Breweries', 'Creative Productions'],
    icon: Users,
    images: [
      '/images/95b1a3_25c1d6803ca146178aace2ca143b2afe_mv2_d_5184_3456_s_4_2.jpg',
      '/images/95b1a3_b370fee1cbfa4351a483691e5fea21ee_mv2_d_5184_3456_s_4_2.jpg',
    ],
  },
];

export default function StudiosPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="gradient-text">Studios</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Four unique spaces across multiple levels, each with its own character and capabilities. 
              Find the perfect backdrop for your creative vision.
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {[
              { value: '4', label: 'Studios' },
              { value: '20,000+', label: 'Total Sq Ft' },
              { value: '300+', label: 'Max Capacity' },
              { value: '6', label: 'Restrooms' },
            ].map((stat, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-brass">{stat.value}</div>
                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Studios Detail */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {studios.map((studio, index) => (
            <motion.div
              key={studio.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`mb-16 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="glass-card rounded-3xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Studio Image */}
                  <div className="relative h-64 md:h-auto min-h-[300px]">
                    <Image
                      src={studio.images[0]}
                      alt={studio.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <span className="text-sm text-brass font-medium">{studio.level}</span>
                      <h3 className="text-3xl font-bold text-white">{studio.name}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-brass font-medium">{studio.subtitle}</span>
                    </div>
                    <p className="text-gray-400 mb-6 leading-relaxed">{studio.description}</p>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="bg-white/5 rounded-lg px-4 py-2">
                        <div className="text-xs text-gray-500">Capacity</div>
                        <div className="text-white font-medium">{studio.capacity}</div>
                      </div>
                      <div className="bg-white/5 rounded-lg px-4 py-2">
                        <div className="text-xs text-gray-500">Size</div>
                        <div className="text-white font-medium">{studio.sqft}</div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm text-gray-500 mb-3">FEATURES</h4>
                      <div className="flex flex-wrap gap-2">
                        {studio.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-xs text-gray-400 bg-white/5 px-3 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Ideal For */}
                    <div>
                      <h4 className="text-sm text-gray-500 mb-3">IDEAL FOR</h4>
                      <div className="flex flex-wrap gap-2">
                        {studio.idealFor.map((item) => (
                          <span
                            key={item}
                            className="text-xs text-brass bg-brass/10 px-3 py-1 rounded-full"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Floor Plans Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Floor <span className="gradient-text">Plans</span>
            </h2>
            <p className="text-gray-400">
              View detailed layouts of each studio space
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden p-4"
          >
            <Image
              src="/images/floorplans.png"
              alt="Sanders Studios Floor Plans"
              width={800}
              height={5357}
              className="w-full h-auto rounded-2xl"
            />
          </motion.div>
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
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to See the Space?
            </h2>
            <p className="text-gray-400 mb-8">
              Schedule a tour and experience our studios in person. Our team will help you find the perfect space for your event.
            </p>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center px-8 py-4 bg-brass hover:bg-brass/80 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
            >
              Book a Tour
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
