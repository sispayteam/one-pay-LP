import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Store, Laptop, KeyRound, Briefcase, ChevronRight, CheckCircle } from 'lucide-react';

interface AudienceCard {
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  painPoint: string;
  solution: string;
  topProduct: string;
  color: string;
}

export default function TargetAudience() {
  const audiences: AudienceCard[] = [
    {
      title: 'Gaming Stores',
      icon: Gamepad2,
      description: 'Specialized video game shops looking to offer digital codes without needing a dedicated desktop terminal.',
      painPoint: 'Expensive register hardware setups and tied-up capital in slow-moving physical key scratch cards.',
      solution: 'Instantly sell on-demand gaming gift codes with our sleek mobile app right on the retail floor.',
      topProduct: 'Steam & PSN Vouchers',
      color: 'from-sky-500 to-indigo-500 text-sky-500'
    },
    {
      title: 'Convenience Stores',
      icon: Store,
      description: 'Neighborhood mini-marts and gas stations striving to drive continuous foot traffic without slow checkout queues.',
      painPoint: 'Clunky standalone utilities for prepaid cards that keep clients waiting in line for key activations.',
      solution: 'Equip cashiers with mobile registers to print vouchers or send them via SMS right at the checkout lane.',
      topProduct: 'Prepaid Telecom & Utilities',
      color: 'from-amber-500 to-orange-500 text-amber-500'
    },
    {
      title: 'Electronics Outlets',
      icon: Laptop,
      description: 'Computer and smartphone stores providing hardware alongside software product activations.',
      painPoint: 'Sourcing, tracking, and hand-writing scratch-card software keys manually during active floor sales.',
      solution: 'Staff can roam the floor, answer questions, scan barcodes, and sell premium antivirus codes right from their phone.',
      topProduct: 'Antivirus & Streaming Plans',
      color: 'from-purple-500 to-pink-500 text-purple-500'
    },
    {
      title: 'Kiosks & Pop-Up Stands',
      icon: KeyRound,
      description: 'Temporary booths, street kiosks, and event-based resellers distributing high-volume digital vouchers.',
      painPoint: 'Unstable internet connections and lack of bulky desk space to accommodate traditional registers.',
      solution: 'Utilize cellular network connections and robust offline mobile modes to process sales on-the-go.',
      topProduct: 'Console & Apple Gift Cards',
      color: 'from-emerald-500 to-teal-500 text-emerald-500'
    },
    {
      title: 'SMEs & Boutiques',
      icon: Briefcase,
      description: 'Boutiques and traditional retail stores looking to future-proof their operations with hybrid digital products.',
      painPoint: 'Running separate systems for loyalty cards, cash registers, and gift card sales.',
      solution: 'A unified handheld mobile POS, integrated customer CRM, and automated supplier network in a single app.',
      topProduct: 'Store Branded Vouchers',
      color: 'from-rose-500 to-red-500 text-rose-500'
    }
  ];

  return (
    <section id="audience" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
            <CheckCircle className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Target Segments</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Optimized for Modern{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
              Retail Operators
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
            Whether you run a brick-and-mortar storefront or an online voucher agency, VoucherFlow handles the friction of licensing so you can focus on scale.
          </p>
        </div>

        {/* Audience Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {audiences.map((aud, idx) => {
            const IconComponent = aud.icon;
            return (
              <motion.div
                key={aud.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 text-left flex flex-col justify-between group transition-all duration-300 hover:shadow-xl hover:border-slate-200"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5 mb-6">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${aud.color.includes('sky') ? 'bg-sky-500/10' : aud.color.includes('amber') ? 'bg-amber-500/10' : aud.color.includes('purple') ? 'bg-purple-500/10' : aud.color.includes('emerald') ? 'bg-emerald-500/10' : 'bg-rose-500/10'} text-slate-800 dark:text-white border border-slate-200/45 dark:border-slate-800/40`}>
                      <IconComponent className="h-6 w-6 text-indigo-500" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {aud.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                    {aud.description}
                  </p>

                  {/* Pain vs Solution Breakdown */}
                  <div className="space-y-4 border-t border-slate-100 dark:border-slate-850 pt-5 mb-6">
                    <div>
                      <span className="block text-[10px] font-bold text-rose-500 uppercase tracking-widest">Core Pain Point</span>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{aud.painPoint}</p>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-emerald-500 uppercase tracking-widest">VoucherFlow Solution</span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed font-semibold">{aud.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Top Voucher Product */}
                <div className="mt-4 pt-4 border-t border-slate-150 dark:border-slate-850 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400 uppercase text-[10px] tracking-wider">Top Product Margin:</span>
                  <span className="bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-lg">
                    {aud.topProduct}
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
