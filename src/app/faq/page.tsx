'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {
    question: 'How large is your venue and what is your capacity?',
    answer: 'Sanders Studios NYC provides over 3,500 square feet of event space spread on two open levels. We can accommodate 300+ people for a cocktail party or reception and 250+ for a seated reception. Our team is excited to work with you to find the perfect layout for your event whether it\'s for 10 or 300.',
  },
  {
    question: 'How late can we stay?',
    answer: 'This all depends on how long you rent the venue for. Alcohol is cut off at 2 AM, however, the venue can be rented past this time if desired. Please inquire with a Sanders Studios representative.',
  },
  {
    question: 'How much time should I allow for my vendors to set-up and tear-down?',
    answer: 'We require our clients to reserve a minimum of one hour at the end of your event for teardown time, but there are no requirements on setup time. We recommend checking in with all of your vendors and your planner to ensure you have adequate time.',
  },
  {
    question: 'Can I decorate the space?',
    answer: 'Yes, we would be happy to work with you to ensure that you can customize the space to your liking while sticking within our guidelines. If you do wish to utilize the walls by hanging things or for decoration purposes, we require that you talk to us about your plans beforehand to ensure we have a plan to return the venue to its original form.',
  },
  {
    question: 'How many restrooms do you have?',
    answer: 'Sanders Studios has six restrooms on the main floor that can all be utilized.',
  },
  {
    question: 'Is your building wheelchair accessible?',
    answer: 'Yes! We have a paved, flat entrance and easy access to the second floor.',
  },
  {
    question: 'Who can I talk to for venue needs on the day of event?',
    answer: 'There will be a Sanders Studios representative on site during your function that can help you with all your needs. The caterers are also very familiar with the space and can assist you as needed.',
  },
  {
    question: 'Can we bring our own alcohol?',
    answer: 'Please speak to a Sanders Studios representative as fees may apply if approved.',
  },
  {
    question: 'Is there parking?',
    answer: 'Yes! Sanders Studios has 10+ parking spots dedicated to the building and an abundance of street parking.',
  },
  {
    question: 'Do you require a damage deposit?',
    answer: 'We do have a security deposit, however the amount will vary depending on your contract. A Sanders Studios representative can tell you more.',
  },
  {
    question: 'Do you have air conditioning and heat?',
    answer: 'Yes, we provide air conditioning and heat.',
  },
  {
    question: 'Where can guests smoke?',
    answer: 'Guests can utilize the outdoor areas to smoke. There is absolutely no smoking inside the facility.',
  },
  {
    question: 'Do we need to hire a planner or day-of-coordinator?',
    answer: 'We strongly recommend it as it will make your event less stressful and more FUN! Let us know if you need a recommendation.',
  },
];

function FAQItem({ question, answer, isOpen, onClick }: { 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      <button
        onClick={onClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <span className="text-white font-medium pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="text-orange-500" size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-6 pb-5 text-gray-400 border-t border-white/10 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to know about booking and using Sanders Studios. 
              Can&apos;t find what you&apos;re looking for? Reach out to our team.
            </p>
          </motion.div>

          {/* FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Terms Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Terms and Conditions</h2>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>In order to reserve a space at our venue, we require half of the rental fee, along with a signed contract.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>We require general liability insurance for all events at our locations. Check to make sure you have a liquor liability component if you plan on serving alcohol at your event.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>There are no restrictions on vendors except for valet and security, should your event require these services.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>Caterers will have access to our kitchen prep area for set-up and storage.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>All prep spaces are equipped with running water, sink, fridge, some counter space and electricity.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>All equipment must be delivered and picked up on the event day.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>Event space must be cleaned and emptied of garbage by the caterer or client.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-t from-orange-500/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <MessageCircle className="w-12 h-12 text-orange-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-gray-400 mb-8">
              Our team is here to help. Reach out and we&apos;ll get back to you as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </Link>
              <a
                href="tel:917-771-4922"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 hover:border-orange-500 text-white font-semibold rounded-full transition-all duration-300"
              >
                (917) 771-4922
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
