'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">SANDERS</span>
              <span className="text-brass"> STUDIOS</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Brooklyn&apos;s premier versatile production and event space. 
              Four unique studios for photoshoots, workshops, events, and more.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://www.instagram.com/sandersstudiosnyc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-brass hover:text-white transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/Sanders-Studios-NYC-101083389202276/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-brass hover:text-white transition-all"
              >
                <Facebook size={18} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-4 tracking-wider">QUICK LINKS</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/studios', label: 'Studios' },
                { href: '/floorplans', label: 'Floorplans' },
                { href: '/services', label: 'Services' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/faq', label: 'FAQ' },
                { href: '/booking', label: 'Book Now' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-brass text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4 tracking-wider">SERVICES</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Film & Photography</li>
              <li>Weddings</li>
              <li>Corporate Events</li>
              <li>Birthday Parties</li>
              <li>Art Exhibitions</li>
              <li>Workshops & Seminars</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-4 tracking-wider">CONTACT</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-brass flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">
                  525 Waverly Avenue<br />
                  Brooklyn, NY 11238
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-brass" size={18} />
                <a href="tel:917-771-4922" className="text-gray-400 text-sm hover:text-brass transition-colors">
                  (917) 771-4922
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-brass" size={18} />
                <a href="mailto:info@sandersstudiosbk.com" className="text-gray-400 text-sm hover:text-brass transition-colors">
                  info@sandersstudiosbk.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Sanders Studios BK. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs">
              Brooklyn&apos;s Creative Hub
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
