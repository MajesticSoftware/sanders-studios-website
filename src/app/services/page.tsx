'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Camera, Users, Heart, Briefcase, Music, Palette, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Film & Photography',
    description: 'Professional-grade studios with natural light, high ceilings, and industrial aesthetics. Perfect for fashion shoots, music videos, commercials, and creative content.',
    features: [
      'Natural daylight from skylights',
      'Loading dock for equipment',
      'High ceilings for lighting rigs',
      'Multiple backdrop options',
      'Climate controlled environment',
    ],
  },
  {
    icon: Heart,
    title: 'Weddings',
    description: 'Create unforgettable memories in our stunning industrial spaces. From intimate ceremonies to grand receptions, our venues provide the perfect romantic backdrop.',
    features: [
      'Customizable layouts',
      'Catering prep kitchen',
      'Multiple ceremony spaces',
      'Romantic ambiance',
      'Photo-ready environments',
    ],
  },
  {
    icon: Briefcase,
    title: 'Corporate Events',
    description: 'Impress clients and colleagues in our sophisticated event spaces. Ideal for product launches, team building, conferences, and networking events.',
    features: [
      'AV equipment friendly',
      'Flexible seating arrangements',
      'Private meeting areas',
      'Professional atmosphere',
      'Easy accessibility',
    ],
  },
  {
    icon: Users,
    title: 'Birthday Parties',
    description: 'Celebrate milestones in style with our versatile party spaces. From sweet sixteens to milestone birthdays, we provide the canvas for your celebration.',
    features: [
      'Open dance floors',
      'Catering accommodations',
      'Sound system ready',
      'Decorating flexibility',
      'All-age friendly spaces',
    ],
  },
  {
    icon: Palette,
    title: 'Art Exhibitions',
    description: 'Showcase artwork in gallery-worthy spaces with white brick walls, concrete floors, and beautiful natural lighting throughout our studios.',
    features: [
      'Gallery-style walls',
      'Excellent natural lighting',
      'Open floor plans',
      'Artist-friendly spaces',
      'Installation flexibility',
    ],
  },
  {
    icon: Music,
    title: 'Music & Entertainment',
    description: 'Host concerts, listening parties, album releases, and live performances in our acoustically versatile spaces with room for audiences of all sizes.',
    features: [
      'Large open spaces',
      'Sound-friendly construction',
      'Stage area options',
      'Green room availability',
      'Late-night availability',
    ],
  },
];

const additionalServices = [
  'Workshops & Seminars',
  'Fashion Shows',
  'Pop-Up Events',
  'Private Dinners',
  'Holiday Parties',
  'Fundraisers',
  'Film Screenings',
  'Podcast Recording',
];

export default function ServicesPage() {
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
              Exclusive <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From intimate gatherings to large-scale productions, Sanders Studios provides 
              the perfect backdrop for every occasion. Discover how we can bring your vision to life.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-3xl p-8 hover:border-orange-500/50 transition-all duration-500 group"
              >
                <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
                  <service.icon className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-500">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              And Much More...
            </h2>
            <p className="text-gray-400">
              Whatever your event, we have a space for it.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {additionalServices.map((service, index) => (
              <motion.span
                key={service}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:border-orange-500/50 hover:text-white transition-all cursor-default"
              >
                {service}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-10 md:p-16"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  Why Choose <span className="gradient-text">Sanders Studios</span>?
                </h2>
                <ul className="space-y-4">
                  {[
                    'Versatile spaces for any event size',
                    'On-site support and coordination',
                    'Preferred vendor recommendations',
                    'Flexible booking and pricing',
                    'Prime Brooklyn location',
                    '10+ years of experience',
                  ].map((item) => (
                    <li key={item} className="flex items-start text-gray-400">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-4 mt-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '300+', label: 'Events Hosted' },
                  { value: '4', label: 'Unique Studios' },
                  { value: '100%', label: 'Satisfaction' },
                  { value: '24/7', label: 'Support' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 rounded-2xl p-6 text-center">
                    <div className="text-3xl font-bold text-orange-500">{stat.value}</div>
                    <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-t from-orange-500/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Plan Your Event?
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Let&apos;s discuss how Sanders Studios can be the perfect venue for your next occasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
              >
                Get a Quote
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/studios"
                className="inline-flex items-center justify-center px-10 py-4 border border-white/20 hover:border-orange-500 text-white font-semibold rounded-full transition-all duration-300"
              >
                Explore Our Spaces
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
