'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Phone, Mail, ArrowLeft, Building, Maximize, Sun, Users } from 'lucide-react';

const studios = [
  {
    id: 'one',
    name: 'Studio One',
    subtitle: 'The Industrial Classic',
    description: 'Exposed brick, industrial windows, 150-300 capacity',
    icon: Building,
    calendarUrl: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ14tbxxwwxGkguNMX34cDWGgCcujyAt2h0C4ZaFIjaUtSN9WAbK8ES9qiWYgBNFguxY_TebOhpa?gv=true',
  },
  {
    id: 'two',
    name: 'Studio Two',
    subtitle: 'The Modern Loft',
    description: 'High ceilings, white brick, flexible layout',
    icon: Maximize,
    calendarUrl: 'https://calendar.google.com/calendar/appointments/AcZssZ2h7ifm2SMHxNIKvuDf_kTBBi0PHk5F3dG-NFk=?gv=true',
  },
  {
    id: 'three',
    name: 'Studio Three',
    subtitle: "The Photographer's Dream",
    description: '7,600+ sq ft with skylights and natural light',
    icon: Sun,
    calendarUrl: 'https://calendar.google.com/calendar/appointments/AcZssZ2OvBEN7w4uQDN6As8h3GAg74XF25ruRpLAyyA=?gv=true',
  },
  {
    id: 'four',
    name: 'Studio Four',
    subtitle: 'The Raw Industrial',
    description: '9,200 sq ft versatile raw space for any production',
    icon: Users,
    calendarUrl: 'https://calendar.google.com/calendar/appointments/AcZssZ0lX22oSQPBPezM3mA2q0CvGSX2AiYmLziAkTs=?gv=true',
  },
];

export default function BookingPage() {
  const [selectedStudio, setSelectedStudio] = useState<string | null>(null);
  const selectedStudioData = studios.find(s => s.id === selectedStudio);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24">
      <section className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brass/10 rounded-full mb-6">
              <Calendar className="w-8 h-8 text-brass" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Book a <span className="gradient-text">Studio</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              Select a studio below to view availability and schedule your booking.
            </p>
          </motion.div>

          {/* Studio Selection Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
          >
            {studios.map((studio, index) => (
              <motion.button
                key={studio.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => setSelectedStudio(studio.id)}
                className={`glass-card rounded-2xl p-5 text-left transition-all duration-300 hover:scale-[1.02] ${
                  selectedStudio === studio.id
                    ? 'border-brass bg-brass/10'
                    : 'hover:border-brass/50'
                }`}
              >
                <studio.icon className={`w-8 h-8 mb-3 ${
                  selectedStudio === studio.id ? 'text-brass' : 'text-gray-500'
                }`} />
                <h3 className={`font-bold mb-1 ${
                  selectedStudio === studio.id ? 'text-brass' : 'text-white'
                }`}>
                  {studio.name}
                </h3>
                <p className="text-xs text-gray-500">{studio.subtitle}</p>
              </motion.button>
            ))}
          </motion.div>

          {/* Calendar Display */}
          <AnimatePresence mode="wait">
            {selectedStudioData ? (
              <motion.div
                key={selectedStudio}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    {selectedStudioData.name}: <span className="text-brass">{selectedStudioData.subtitle}</span>
                  </h2>
                  <p className="text-gray-400 mt-2">{selectedStudioData.description}</p>
                </div>
                <div className="glass-card rounded-3xl overflow-hidden p-2 md:p-4">
                  <iframe
                    src={selectedStudioData.calendarUrl}
                    style={{ border: 0 }}
                    width="100%"
                    height="600"
                    frameBorder="0"
                    title={`Book ${selectedStudioData.name}`}
                    className="rounded-2xl bg-white"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card rounded-3xl p-12 text-center"
              >
                <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">
                  Select a Studio
                </h3>
                <p className="text-gray-500">
                  Choose a studio above to view availability and book your session.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Alternative Contact Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-500 mb-6">
              Prefer to reach out directly? We&apos;re here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:917-771-4922"
                className="inline-flex items-center justify-center px-6 py-3 bg-white/5 border border-white/10 hover:border-brass text-white font-medium rounded-full transition-all duration-300"
              >
                <Phone className="mr-2" size={18} />
                (917) 771-4922
              </a>
              <a
                href="mailto:info@sandersstudiosbk.com"
                className="inline-flex items-center justify-center px-6 py-3 bg-white/5 border border-white/10 hover:border-brass text-white font-medium rounded-full transition-all duration-300"
              >
                <Mail className="mr-2" size={18} />
                info@sandersstudiosbk.com
              </a>
            </div>
          </motion.div>

          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <Link
              href="/"
              className="inline-flex items-center text-gray-500 hover:text-brass transition-colors"
            >
              <ArrowLeft className="mr-2" size={18} />
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
