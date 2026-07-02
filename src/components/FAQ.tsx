import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'How do I download and install the VoucherFlow Mobile App?',
      answer: 'The app is available directly on the iOS App Store and Google Play Store. Once you register on our website or request a trial, we will instantly send you an authentication magic-link via email or SMS to log into your secure merchant workspace.'
    },
    {
      question: 'Do I need any specialized POS terminal hardware?',
      answer: 'No specialized hardware is required! You can use the camera on your smartphone or tablet to scan barcodes instantly. If you wish to print physical receipts, the VoucherFlow app automatically syncs with standard portable Bluetooth thermal printers.'
    },
    {
      question: 'What are the retail margins for digital vouchers like Steam & PlayStation?',
      answer: 'Retailer commission margins vary between 5.5% and 8.5% net profit depending on your plan and monthly sales volume. We connect you directly to premium global distributors so you get the lowest possible cost-per-code with zero physical scratch card liability.'
    },
    {
      question: 'Does the mobile application support offline transactions?',
      answer: 'Yes! If you temporarily lose cellular coverage or Wi-Fi connectivity, VoucherFlow safely queues your sales and offline customer logs. Transactions are fully synchronized with our cloud servers the second your device reconnects.'
    },
    {
      question: 'Are there any hidden activation or installation fees?',
      answer: 'Absolutely not. We believe in 100% pricing transparency. There are no setup fees, contract lock-ins, or physical surcharge fees. You pay a simple monthly subscription based on your active registers.'
    },
    {
      question: 'How secure is the digital key distribution pipeline?',
      answer: 'Security is our absolute priority. VoucherFlow is PCI-DSS Compliant and employs end-to-end SSL encryption. Codes are fetched and activated in real-time only upon payment completion, eliminating internal cashier shrinkage and external fraud risks.'
    }
  ];

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Support & Guidance</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
              Questions
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
            Everything you need to know about setting up your mobile digital POS, supplier integrations, and launching instantly.
          </p>
        </div>

        {/* Interactive Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-semibold text-slate-900 dark:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/40 transition-colors focus:outline-hidden cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg tracking-tight pr-4">{faq.question}</span>
                  <div className={`p-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-600' : ''}`}>
                    <ChevronDown className="h-4.5 w-4.5" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-6 sm:px-6 text-sm text-slate-600 dark:text-slate-350 leading-relaxed border-t border-slate-100/50 dark:border-slate-800/50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick Contact Accent */}
        <div className="mt-12 p-6 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Still have questions?</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Our 24/7 technical team is ready to walk you through configuration steps.</p>
            </div>
          </div>
          <a 
            href="#demo"
            className="px-5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 text-xs font-bold text-slate-900 dark:text-white rounded-xl shadow-xs transition-all cursor-pointer"
          >
            Contact Integration Experts
          </a>
        </div>

      </div>
    </section>
  );
}
