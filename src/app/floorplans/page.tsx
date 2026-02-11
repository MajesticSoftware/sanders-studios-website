'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';

export default function FloorplansPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24">
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Floor <span className="gradient-text">Plans</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              View detailed layouts of each studio space to help plan your event or production.
            </p>
            <a
              href="/FLOORPLANS  SANDERS STUDIOS.pdf"
              download
              className="inline-flex items-center justify-center px-6 py-3 bg-brass hover:bg-brass/80 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
            >
              <Download className="mr-2" size={20} />
              Download PDF
            </a>
          </motion.div>

          {/* Embedded PDF Viewer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl overflow-hidden p-2 md:p-4"
          >
            <iframe
              src="/FLOORPLANS  SANDERS STUDIOS.pdf"
              width="100%"
              height="900"
              className="rounded-2xl bg-white"
              title="Sanders Studios Floor Plans"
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
              Schedule a tour and experience our studios in person.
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
