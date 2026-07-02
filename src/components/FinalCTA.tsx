import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, PhoneCall, Gift, ShieldCheck } from 'lucide-react';

interface FinalCTAProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
}

export default function FinalCTA({ onOpenTrial, onOpenDemo }: FinalCTAProps) {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden">
      
      {/* Background Graphic Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] rounded-full bg-purple-600/10 blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Curved Card Container */}
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white border border-indigo-500/15 relative overflow-hidden shadow-2xl">
          
          {/* Subtle line background lines */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent opacity-60" />

          <div className="relative grid md:grid-cols-12 gap-8 items-center">
            {/* Left side text */}
            <div className="md:col-span-7 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-350 font-bold text-xs mb-6 border border-white/5 uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Zero Installation Surcharge</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Ready to Modernize Your{' '}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent italic">
                  Mobile POS Team?
                </span>
              </h2>

              <p className="mt-6 text-sm sm:text-base text-indigo-200/95 max-w-xl leading-relaxed">
                Start selling high-yield digital vouchers and gift cards on-demand, automate inventory, and reward customers directly from your smartphone or tablet using the VoucherFlow Mobile App.
              </p>

              {/* Bullet guarantees */}
              <div className="mt-8 grid grid-cols-2 gap-3.5 text-xs text-indigo-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                  <span>Download on iOS & Android</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                  <span>Instant Bluetooth Sync</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                  <span>Offline Transaction Mode</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                  <span>99.99% Voucher API Uptime</span>
                </div>
              </div>
            </div>

            {/* Right side trigger CTA buttons */}
            <div className="md:col-span-5 flex flex-col gap-4 items-stretch sm:items-center justify-center">
              <button
                onClick={onOpenTrial}
                className="w-full sm:max-w-xs py-4 px-6 text-base font-bold text-slate-900 bg-white rounded-full hover:bg-slate-100 shadow-xl transition-all duration-200 transform active:scale-98 cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Download Mobile App</span>
                <ArrowRight className="h-4.5 w-4.5 text-indigo-600 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full sm:max-w-xs py-4 px-6 text-base font-bold text-white bg-slate-800/80 hover:bg-slate-800 rounded-full border border-white/10 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <PhoneCall className="h-4 w-4 text-indigo-300" />
                <span>Book an App Tour</span>
              </button>

              <span className="text-[10px] text-indigo-300 tracking-wider uppercase font-semibold block mt-1">
                ★ Instant iOS & Android Setup
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
