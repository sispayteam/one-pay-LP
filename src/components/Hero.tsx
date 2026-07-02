import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Sparkles, CheckCircle2, ChevronRight, Gamepad2, Ticket, CreditCard, ShieldCheck, Smartphone, Wifi, Zap, Share2, Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
}

export default function Hero({ onOpenTrial, onOpenDemo }: HeroProps) {
  const [selectedProduct, setSelectedProduct] = useState<'steam' | 'playstation' | 'razer'>('steam');
  const [simState, setSimState] = useState<'idle' | 'generating' | 'success'>('idle');
  const [pinCode, setPinCode] = useState('');
  const [copied, setCopied] = useState(false);
  const { t, language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  const handleSimulateActivation = () => {
    if (simState === 'generating' || simState === 'success') {
      setSimState('idle');
      return;
    }
    
    setSimState('generating');
    setTimeout(() => {
      const randomPin = Array.from({ length: 4 }, () => 
        Math.floor(1000 + Math.random() * 9000)
      ).join('-');
      setPinCode(`VF-${randomPin}`);
      setSimState('success');
    }, 1200);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(pinCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-12 left-[10%] w-[400px] h-[400px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/10 blur-[100px]" />
        <div className="absolute top-24 right-[10%] w-[450px] h-[450px] rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[110px]" />
        <div className="absolute bottom-10 left-[30%] w-[350px] h-[350px] rounded-full bg-blue-500/5 dark:bg-blue-500/5 blur-[90px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline and CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col text-start"
          >
            {/* Tagline */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6 w-fit">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
              <span>{t('hero.badge')}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
            >
              {t('hero.title1')} <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
                {t('hero.title2')}
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-slate-600 dark:text-slate-350 max-w-2xl leading-relaxed font-normal"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Benefit Checkmarks */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 text-sm text-slate-600 dark:text-slate-300"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('hero.bullet1')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('hero.bullet2')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('hero.bullet3')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>{t('hero.bullet4')}</span>
              </div>
            </motion.div>

            {/* Call To Actions */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
            >
              <button
                onClick={onOpenTrial}
                className="px-8 py-4 text-base font-bold text-white bg-indigo-600 rounded-xl shadow-xl shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all duration-200 transform active:scale-98 cursor-pointer text-center flex items-center justify-center gap-2 group"
              >
                <span>{t('hero.btnDownload')}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenDemo}
                className="flex items-center gap-2 px-6 py-4 text-base font-semibold text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-850 transition-all duration-200 cursor-pointer text-center justify-center"
              >
                <Play className="h-4 w-4 text-indigo-600 fill-indigo-600" />
                <span>{t('hero.btnTour')}</span>
              </button>
            </motion.div>

            {/* App Badges */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center gap-4 text-slate-400"
            >
              <div className="flex items-center gap-1">
                <Smartphone className="h-4 w-4" />
                <span className="text-xs font-semibold">{t('hero.compatible')}</span>
              </div>
            </motion.div>

            {/* Live Trust Metrics */}
            <motion.div
              variants={itemVariants}
              className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-900 flex flex-wrap gap-x-8 gap-y-4 text-start"
            >
              <div>
                <span className="block text-2xl font-bold text-slate-900 dark:text-white">50k+</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t('hero.statDownloads')}</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-slate-900 dark:text-white">$45M+</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t('hero.statSales')}</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-slate-900 dark:text-white">4.9 ★</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t('hero.statRating')}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: High-fidelity interactive CSS Smartphone Simulator */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Visual background rings */}
            <div className="absolute w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full border border-indigo-500/10 dark:border-indigo-500/5 animate-spin-slow z-0" />
            <div className="absolute w-[380px] sm:w-[500px] h-[380px] sm:h-[500px] rounded-full border border-blue-500/5 dark:border-blue-500/3 animate-reverse-spin z-0" />

            {/* Glowing Core */}
            <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-indigo-600/20 to-violet-600/20 blur-3xl z-0" />

            {/* Smartphone device frame */}
            <div className="relative w-[300px] h-[610px] bg-slate-950 rounded-[44px] border-[8px] border-slate-900 shadow-2xl overflow-hidden ring-12 ring-slate-900/10 dark:ring-white/5 flex flex-col z-10 text-white">
              {/* Phone Notch/Dynamic Island */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-40 flex items-center justify-between px-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-900/40 border border-indigo-600/10" />
              </div>

              {/* Status Bar */}
              <div className="h-10 px-6 pt-3 flex items-center justify-between text-[11px] font-semibold text-slate-400 select-none z-30">
                <span>10:02 AM</span>
                <div className="flex items-center gap-1.5">
                  <Wifi className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1 py-0.25 rounded border border-emerald-500/20 font-bold">ONLINE</span>
                </div>
              </div>

              {/* Mobile Screen App Body */}
              <div className="flex-1 flex flex-col bg-slate-900 px-4 pt-1 pb-6 overflow-y-auto overflow-x-hidden text-left relative">
                {/* Custom App Header */}
                <div className="flex items-center justify-between mb-4 mt-1">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Device Register #04</span>
                    <h3 className="text-sm font-bold tracking-tight text-white">VoucherFlow Mobile</h3>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                </div>

                {/* Simulated Register Stats widget */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-850 mb-4 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] uppercase text-slate-400 font-bold">Today's Sales</span>
                    <span className="text-base font-mono font-bold text-emerald-400">$2,481.50</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] uppercase text-slate-400 font-bold">Vouchers Sold</span>
                    <span className="text-sm font-semibold text-white">41 Keys</span>
                  </div>
                </div>

                {/* Step title */}
                <span className="block text-[10px] uppercase font-extrabold text-slate-400 tracking-widest mb-2.5">1. Select Digital Voucher</span>

                {/* Mini grid of products inside the phone screen */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { id: 'steam', label: 'Steam $50', color: 'bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border-sky-500/20' },
                    { id: 'playstation', label: 'Play $100', color: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border-blue-500/20' },
                    { id: 'razer', label: 'Razer $25', color: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/20' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p.id as any);
                        if (simState === 'success') setSimState('idle');
                      }}
                      className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all duration-250 flex flex-col items-center gap-1 ${p.color} ${selectedProduct === p.id ? 'ring-2 ring-indigo-500 border-transparent bg-indigo-500/20' : ''}`}
                    >
                      <Gamepad2 className="h-4.5 w-4.5 mb-0.5" />
                      <span className="text-[10px] font-bold tracking-tight block truncate w-full">{p.label}</span>
                    </button>
                  ))}
                </div>

                {/* Customer Details Box inside Phone */}
                <div className="space-y-2 mb-4">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-400 mb-0.5">Delivery Phone (SMS)</label>
                    <input
                      type="text"
                      readOnly
                      value="+1 (555) 902-8411"
                      className="w-full text-[10px] p-2 bg-slate-950 border border-slate-800 text-slate-300 rounded-lg focus:outline-hidden font-mono"
                    />
                  </div>
                </div>

                {/* Simulated Trigger Button */}
                <button
                  onClick={handleSimulateActivation}
                  disabled={simState === 'generating'}
                  className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-700 hover:to-violet-700 text-xs font-bold rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>
                    {simState === 'idle' ? 'Activate & Send Code' : 
                     simState === 'generating' ? 'Securing Retail Gateway...' : 
                     'Reset / Simulate Another'}
                  </span>
                </button>

                {/* Animated Simulated Receipt Slide Out */}
                <div className="mt-4 flex-1 flex flex-col justify-end">
                  <AnimatePresence mode="wait">
                    {simState === 'generating' && (
                      <motion.div
                        key="gen"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-slate-950/80 border border-indigo-500/20 rounded-xl text-center flex flex-col items-center justify-center"
                      >
                        <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mb-1.5" />
                        <span className="text-[10px] text-slate-300 font-semibold uppercase tracking-wider">Generating Serial</span>
                      </motion.div>
                    )}

                    {simState === 'success' && (
                      <motion.div
                        key="receipt"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="p-3.5 bg-white text-slate-900 rounded-xl shadow-xl border border-slate-100 flex flex-col relative"
                      >
                        {/* Receipt zigzag border on top */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-[linear-gradient(45deg,transparent_33.333%,#ffffff_33.333%,#ffffff_66.667%,transparent_66.667%),linear-gradient(-45deg,transparent_33.333%,#ffffff_33.333%,#ffffff_66.667%,transparent_66.667%)] bg-[size:10px_10px]" />
                        
                        <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-2 mb-2">
                          <div>
                            <span className="block text-[8px] uppercase text-slate-400 font-bold">Voucher Status</span>
                            <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-0.5">
                              ● ACTIVE / DELIVERED
                            </span>
                          </div>
                          <Share2 className="h-3.5 w-3.5 text-slate-400" />
                        </div>

                        <div className="space-y-1 text-[11px] mb-3">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Product:</span>
                            <span className="font-bold">
                              {selectedProduct === 'steam' ? 'Steam Wallet $50' : 
                               selectedProduct === 'playstation' ? 'PlayStation Store $100' : 
                               'Razer Gold Pin $25'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Transaction ID:</span>
                            <span className="font-mono font-bold text-[10px]">#VF-8910243</span>
                          </div>
                        </div>

                        {/* Generated Code container */}
                        <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg text-center relative group">
                          <span className="block text-[8px] uppercase text-slate-400 font-extrabold tracking-wider mb-0.5">Secure Code PIN</span>
                          <div className="flex items-center justify-between px-1">
                            <code className="text-[12px] font-mono font-bold text-indigo-700 select-all block truncate w-full">{pinCode}</code>
                            <button onClick={handleCopyCode} className="text-slate-400 hover:text-slate-600 cursor-pointer shrink-0">
                              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                            </button>
                          </div>
                        </div>

                        <span className="text-[8px] text-slate-400 text-center mt-2 font-mono">Receipt sent via instant SMS to +1 (555) 902-8411</span>
                      </motion.div>
                    )}

                    {simState === 'idle' && (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-3.5 bg-slate-950 border border-slate-850 rounded-xl text-center"
                      >
                        <p className="text-[10px] text-slate-400 leading-relaxed">
                          Tap <strong className="text-slate-200">Activate & Send Code</strong> above to simulate a live digital code checkout pipeline instantly on this virtual smartphone register.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Home Indicator line */}
              <div className="h-5 flex items-center justify-center pb-2 bg-slate-900 select-none z-30">
                <div className="w-24 h-1 bg-slate-700 rounded-full" />
              </div>
            </div>

            {/* Bottom floating secure badge indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3, type: "spring" }}
              className="absolute -bottom-2 -left-4 sm:left-4 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg flex items-center gap-2.5 z-20"
            >
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Secured API Gateways</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">ISO 27001 Compliant</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
