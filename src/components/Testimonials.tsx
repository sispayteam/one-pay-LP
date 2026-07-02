import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquareCode, BadgeCheck } from 'lucide-react';
import { TestimonialItem } from '../types';

export default function Testimonials() {
  const reviews: TestimonialItem[] = [
    {
      id: 't1',
      author: 'Sarah Jenkins',
      role: 'Co-founder',
      storeName: 'Nexus Games & Hobbies',
      quote: 'VoucherFlow literally saved our storefront. Physical gaming hardware margins are practically zero nowadays, but adding high-margin digital Steam keys and gaming vouchers directly to our tablet devices and smartphones using the mobile app has boosted monthly net profits by 38%.',
      avatar: 'SJ',
      rating: 5,
      growthTag: '38% Net Profit Margin Increase'
    },
    {
      id: 't2',
      author: 'Mo El-Amir',
      role: 'Retail Director',
      storeName: 'Express MiniMarts Group',
      quote: 'We integrated the VoucherFlow mobile app across all six of our convenience stores. The cashiers love the speed of the camera-based barcode scanning on their phones, and the automatic digital supplier API key replenishment means we never run dry on hot-ticket gift cards.',
      avatar: 'ME',
      rating: 5,
      growthTag: '6 Locations Fully Synced'
    },
    {
      id: 't3',
      author: 'Elena Rostova',
      role: 'Operations Manager',
      storeName: 'GiftCardHQ Online',
      quote: 'Before finding VoucherFlow, we manually cataloged digital PIN codes. Now, our mobile field agents use the on-the-go app to sell vouchers in secondary markets, dispatching codes to customers via WhatsApp in 12ms flat.',
      avatar: 'ER',
      rating: 5,
      growthTag: '12ms Digital Dispatch SLA'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquareCode className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Success Stories</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Trusted by Resellers &{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
              Independent Store Owners
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
            Learn how retailers are modernizing their registers, decreasing credit liability, and tapping into high-yield digital vouchers.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 text-left flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-slate-200"
            >
              <div>
                {/* Five Stars Row */}
                <div className="flex gap-1 mb-6 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, rIdx) => (
                    <Star key={rIdx} className="h-4.5 w-4.5 fill-amber-500" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed italic mb-8">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div>
                {/* Growth Achievement Tag */}
                <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-bold">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>{rev.growthTag}</span>
                </div>

                <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-850 pt-4">
                  {/* Styled Rounded Initials Avatar */}
                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{rev.author}</h4>
                    <span className="text-[11px] text-slate-400">{rev.role}, <strong className="text-slate-500 dark:text-slate-300">{rev.storeName}</strong></span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Trust Logo Strip */}
        <div className="mt-20 pt-10 border-t border-slate-150 dark:border-slate-850 text-center">
          <span className="text-xs uppercase tracking-widest font-extrabold text-slate-400">Integrated with Industry Standards</span>
          <div className="mt-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-6 text-sm font-bold text-slate-400 dark:text-slate-500 font-mono">
            <span>⚡ STEAM ACTIVATION API</span>
            <span>🎮 PLAYSTATION NETWORK PLATFORM</span>
            <span>📱 GOOGLE PLAY SERVICE</span>
            <span>🔒 STRIPE CONNECTIONS</span>
            <span>🧾 SHOPIFY INTEGRATION</span>
          </div>
        </div>

      </div>
    </section>
  );
}
