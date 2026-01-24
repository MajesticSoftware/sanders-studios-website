'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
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
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to book your event or have questions? We&apos;d love to hear from you.
              Reach out and let&apos;s make your vision a reality.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              {/* Contact Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-6">
                  <MapPin className="text-brass mb-4" size={28} />
                  <h3 className="text-white font-semibold mb-2">Location</h3>
                  <p className="text-gray-400 text-sm">
                    525 Waverly Avenue<br />
                    Brooklyn, NY 11238
                  </p>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=525+Waverly+Ave,+Brooklyn,+NY+11238"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-brass hover:text-sandstone text-sm font-medium"
                  >
                    Get Directions →
                  </a>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <Phone className="text-brass mb-4" size={28} />
                  <h3 className="text-white font-semibold mb-2">Phone</h3>
                  <a
                    href="tel:917-771-4922"
                    className="text-gray-400 hover:text-brass transition-colors"
                  >
                    (917) 771-4922
                  </a>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <Mail className="text-brass mb-4" size={28} />
                  <h3 className="text-white font-semibold mb-2">Email</h3>
                  <a
                    href="mailto:info@sandersstudiosbk.com"
                    className="text-gray-400 hover:text-brass transition-colors text-sm"
                  >
                    info@sandersstudiosbk.com
                  </a>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <Clock className="text-brass mb-4" size={28} />
                  <h3 className="text-white font-semibold mb-2">Hours</h3>
                  <p className="text-gray-400 text-sm">
                    By Appointment<br />
                    7 Days a Week
                  </p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="glass-card rounded-3xl overflow-hidden h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.5547089899897!2d-73.9658!3d40.6832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b8f8a0d3e35%3A0x1234567890abcdef!2s525%20Waverly%20Ave%2C%20Brooklyn%2C%20NY%2011238!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sanders Studios Location"
                />
              </div>

              {/* Quick Note */}
              <div className="glass-card rounded-2xl p-6 border-l-4 border-brass">
                <h3 className="text-white font-semibold mb-2">Planning Your Visit?</h3>
                <p className="text-gray-400 text-sm">
                  We offer guided tours of all our studios. Schedule a visit to see our spaces 
                  in person and discuss how we can bring your event vision to life.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
