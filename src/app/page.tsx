'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Users, Calendar, Sparkles } from 'lucide-react';

const CityScene = dynamic(() => import('@/components/CityScene'), { ssr: false });

const studios = [
  {
    name: 'STUDIO ONE',
    description: 'Exposed brick walls, industrial windows, ambient lighting. Perfect for photoshoots, workshops, seminars, and special events.',
    capacity: '150-300 persons',
    features: ['Exposed Brick', 'Industrial Windows', 'Ambient Lighting'],
    image: '/images/86bc9b_b1bd3ee09c7740e1b410fea1977a5c87_mv2.jpg',
  },
  {
    name: 'STUDIO TWO',
    description: 'High ceilings, exposed beams, recessed lighting, concrete floors and white exposed brick. Ideal for art exhibitions and loft events.',
    capacity: 'Open Loft Space',
    features: ['High Ceilings', 'Exposed Beams', 'White Brick'],
    image: '/images/86bc9b_78055b914e524e82834566fc74a9bd34_mv2.jpg',
  },
  {
    name: 'STUDIO THREE',
    description: 'A photographer\'s dream with 7,600+ sq ft, humongous skylights, idyllic lighting, and concrete floors.',
    capacity: '7,600+ sq ft',
    features: ['Skylights', 'Natural Light', 'High Ceilings'],
    image: '/images/95b1a3_e2f9563375e64d329b042c99473db383_mv2.jpg',
  },
  {
    name: 'STUDIO FOUR',
    description: 'Raw and industrial space perfect for breweries, movie sets, or runway shows. Let your imagination run wild.',
    capacity: 'Versatile Space',
    features: ['Raw Industrial', 'Versatile', 'Open Layout'],
    image: '/images/95b1a3_25c1d6803ca146178aace2ca143b2afe_mv2_d_5184_3456_s_4_2.jpg',
  },
];

const steps = [
  { number: '01', title: 'SEND US A NOTE', description: 'We don\'t keep you waiting' },
  { number: '02', title: 'TOUR THE SPACE', description: 'Take a guided tour with a venue rep' },
  { number: '03', title: 'PICK YOUR DATE', description: 'We help you find the perfect date' },
  { number: '04', title: 'PLAN YOUR EVENT', description: 'Check out our vendors and resources' },
];

export default function Home() {
  return (
    <>
      <CityScene />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Full Logo */}
            <div className="mb-8">
              <div className="relative w-[280px] md:w-[400px] h-[120px] md:h-[170px] mx-auto bg-white/95 rounded-lg shadow-2xl p-2">
                <Image
                  src="/images/SANDERS_STUDIOS_FinalLogo.jpg"
                  alt="Sanders Studios Brooklyn New York"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="text-white drop-shadow-lg">SANDERS</span>
              <br />
              <span className="gradient-text">STUDIOS</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-4 drop-shadow-lg">
              Brooklyn&apos;s Premier Versatile Production & Event Space
            </p>
            <p className="text-white/70 max-w-xl mx-auto mb-10 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full inline-block drop-shadow-md">
              525 Waverly Avenue, Brooklyn, NY 11238
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center px-8 py-4 bg-brass hover:bg-brass/90 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 animate-pulse-glow"
              >
                Book a Tour
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/studios"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 hover:border-brass text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/5"
              >
                Explore Studios
              </Link>
            </div>
          </motion.div>
          
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '4', label: 'Unique Studios' },
              { value: '3,500+', label: 'Sq Ft Space' },
              { value: '300+', label: 'Max Capacity' },
              { value: '10+', label: 'Years Experience' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-brass">{stat.value}</div>
                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-brass rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Services Icons */}
      <section className="relative py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Camera, label: 'Film & Photo' },
              { icon: Users, label: 'Corporate Events' },
              { icon: Calendar, label: 'Weddings' },
              { icon: Sparkles, label: 'Special Events' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center hover:border-brass/50 transition-all duration-300 group"
              >
                <item.icon className="w-10 h-10 text-brass mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-medium">{item.label}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Studios Section */}
      <section className="relative py-24 bg-gradient-to-b from-black/50 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="gradient-text">Studios</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Four unique spaces designed to bring your creative vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {studios.map((studio, index) => (
              <motion.div
                key={studio.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-3xl overflow-hidden hover:border-brass/50 transition-all duration-500 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={studio.image}
                    alt={studio.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                    <h3 className="text-2xl font-bold text-white group-hover:text-brass transition-colors">
                      {studio.name}
                    </h3>
                    <span className="text-sm text-brass bg-brass/10 px-3 py-1 rounded-full backdrop-blur-sm">
                      {studio.capacity}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-400 mb-4">{studio.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {studio.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/studios"
              className="inline-flex items-center text-brass hover:text-sandstone font-medium transition-colors"
            >
              View Floor Plans
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Lock In Your <span className="gradient-text">Location</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The process is simple. Four easy steps to book your perfect venue.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-brass/50 to-transparent" />
                )}
                <div className="w-16 h-16 bg-brass rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-t from-brass/10 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Create Something <span className="gradient-text">Amazing</span>?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Whether it&apos;s a photoshoot, corporate event, wedding, or creative project,
              Sanders Studios is the perfect backdrop for your next big moment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-4 bg-brass hover:bg-brass/90 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
              >
                Contact Us Today
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <a
                href="tel:917-771-4922"
                className="inline-flex items-center justify-center px-10 py-4 border border-white/20 hover:border-brass text-white font-semibold rounded-full transition-all duration-300"
              >
                (917) 771-4922
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
