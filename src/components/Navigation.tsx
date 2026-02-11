'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Facebook } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/studios', label: 'STUDIOS' },
  { href: '/floorplans', label: 'FLOORPLANS' },
  { href: '/services', label: 'SERVICES' },
  { href: '/gallery', label: 'GALLERY' },
  { href: '/faq', label: 'FAQ' },
  { href: '/booking', label: 'BOOK NOW' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center space-x-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative w-14 h-10 overflow-hidden"
              >
                <Image
                  src="/images/logo-transparent.png"
                  alt="Sanders Studios"
                  fill
                  className="object-contain"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl font-bold tracking-wider"
              >
                <span className="text-white">SANDERS</span>
                <span className="text-brass"> STUDIOS</span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-brass text-sm font-medium tracking-widest transition-colors duration-300 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brass transition-all duration-300 group-hover:w-full" />
                  </Link>
                </motion.div>
              ))}
              
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-white/20">
                <a
                  href="https://www.instagram.com/sandersstudiosnyc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-brass transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://www.facebook.com/Sanders-Studios-NYC-101083389202276/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-brass transition-colors"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-b border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-gray-300 hover:text-brass text-lg font-medium tracking-widest py-2 transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              <div className="flex items-center space-x-6 pt-4 border-t border-white/10">
                <a
                  href="https://www.instagram.com/sandersstudiosnyc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-brass transition-colors"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="https://www.facebook.com/Sanders-Studios-NYC-101083389202276/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-brass transition-colors"
                >
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
