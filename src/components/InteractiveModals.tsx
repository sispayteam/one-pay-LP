import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Copy, ArrowRight, Calendar, Sparkles, Building2, ShieldCheck, Mail, Phone, Loader2 } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'trial' | 'demo';
}

export default function InteractiveModals({ isOpen, onClose, type }: ModalProps) {
  // --- Form fields ---
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [storeName, setStoreName] = useState('');
  const [salesVolume, setSalesVolume] = useState('<$10k');
  const [demoInterest, setDemoInterest] = useState('Digital Voucher Catalog Sourcing');
  const [demoDate, setDemoDate] = useState('2026-07-10');
  const [demoTime, setDemoTime] = useState('14:00');

  // --- Submission states ---
  const [submitStage, setSubmitStage] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [loadingText, setLoadingText] = useState('Validating credentials...');
  const [copiedKey, setCopiedKey] = useState(false);

  // Mock values for success sheet
  const mockApiKey = 'pk_live_vflow_9a7b21e8d4cf52a0a19e8';

  const handleCopyKey = () => {
    navigator.clipboard?.writeText(mockApiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStage('submitting');

    if (type === 'trial') {
      setLoadingText('Securing cloud sandbox server...');
      setTimeout(() => {
        setLoadingText('Initializing digital catalog APIs...');
        setTimeout(() => {
          setLoadingText('Generating store access keys...');
          setTimeout(() => {
            setSubmitStage('success');
          }, 8000); // short delay for realistic sequence
        }, 1200);
      }, 1200);
    } else {
      setLoadingText('Parsing specialist availability...');
      setTimeout(() => {
        setLoadingText('Allocating Lead Retail Architect...');
        setTimeout(() => {
          setLoadingText('Generating secure meeting conference...');
          setTimeout(() => {
            setSubmitStage('success');
          }, 1000);
        }, 1200);
      }, 1200);
    }
  };

  const handleCloseReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setStoreName('');
    setSubmitStage('idle');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Dark overlay backdrop */}
      <div 
        onClick={handleCloseReset}
        className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/85 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Modal Frame Container */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 text-left z-10 overflow-hidden text-slate-900 dark:text-white transition-all duration-300">
        
        {/* Absolute header visual line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

        {/* Close Button */}
        <button
          onClick={handleCloseReset}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-850 transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait">
          
          {/* STAGE 1: FORM INPUTS */}
          {submitStage === 'idle' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-150 dark:border-indigo-900/50 uppercase tracking-widest mb-3">
                  <Sparkles className="h-3 w-3" />
                  <span>Secure Mobile App Signup</span>
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {type === 'trial' ? 'Download VoucherFlow Mobile App' : 'Book a 1-on-1 App Tour'}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {type === 'trial' 
                    ? 'No credit card or activation fees. Gain full access to the handheld POS client and real-time backend.' 
                    : 'Speak with an integration specialist to configure your mobile catalog strategy.'}
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Cooper"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-850 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Work Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@retailcorp.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-850 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Store / Business Name *</label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                      <input
                        required
                        type="text"
                        placeholder="Nexus Hobbies LLC"
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        className="w-full pl-10 pr-3 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-850 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/50 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                      <input
                        type="tel"
                        placeholder="+1 (555) 391-2894"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-3 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-850 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {type === 'trial' ? (
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Estimated Monthly Sales Volume</label>
                    <select
                      value={salesVolume}
                      onChange={(e) => setSalesVolume(e.target.value)}
                      className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-800 dark:text-white focus:outline-hidden transition-all"
                    >
                      <option value="<$10k">Under $10,000 / month</option>
                      <option value="$10k-$50k">$10,000 - $50,000 / month</option>
                      <option value="$50k-$200k">$50,000 - $200,000 / month</option>
                      <option value=">$200k">Over $200,000 / month</option>
                    </select>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Key Area of Interest</label>
                      <select
                        value={demoInterest}
                        onChange={(e) => setDemoInterest(e.target.value)}
                        className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-800 dark:text-white focus:outline-hidden transition-all"
                      >
                        <option>Digital Voucher Catalog Sourcing</option>
                        <option>Handheld POS Setup & Bluetooth Printers</option>
                        <option>Loyalty Point Engine & CRM</option>
                        <option>API Reseller Key Integrations</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Preferred Date</label>
                        <input
                          type="date"
                          value={demoDate}
                          onChange={(e) => setDemoDate(e.target.value)}
                          className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-850 dark:text-white focus:outline-hidden transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Preferred Time</label>
                        <input
                          type="time"
                          value={demoTime}
                          onChange={(e) => setDemoTime(e.target.value)}
                          className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-850 text-slate-850 dark:text-white focus:outline-hidden transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Secure Agreement box */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850 text-[10px] text-slate-400 leading-relaxed flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    required
                    defaultChecked
                    className="rounded text-blue-600 focus:ring-blue-500 mt-0.5"
                  />
                  <span>I agree to receive transactional updates and authorize VoucherFlow to create a trial app workspace mapped to my email address.</span>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full py-4 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 hover:opacity-95 rounded-xl cursor-pointer shadow-lg shadow-indigo-500/10 hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <span>{type === 'trial' ? 'Get Mobile Download Link' : 'Confirm App Tour Booking'}</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </form>
            </motion.div>
          )}

          {/* STAGE 2: SUBMITTING PIPELINE ANIMATION */}
          {submitStage === 'submitting' && (
            <motion.div
              key="submitting"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center flex flex-col items-center justify-center"
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
                <Loader2 className="h-12 w-12 text-blue-600 dark:text-blue-400 animate-spin relative" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Connecting Secured Gateways</h4>
              <p className="mt-2 text-xs text-slate-400 max-w-xs">{loadingText}</p>
            </motion.div>
          )}

          {/* STAGE 3: SUCCESS WORKFLOW OUTCOME */}
          {submitStage === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center flex flex-col items-center justify-center"
            >
              <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-5 animate-bounce">
                <Check className="h-8 w-8 stroke-[3]" />
              </div>

              {type === 'trial' ? (
                <div className="text-center w-full">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Your Trial Sandbox is Live!</h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    We have sent administrative login credentials and POS configuration links to <strong className="text-slate-700 dark:text-slate-200">{email}</strong>.
                  </p>

                  {/* Generated API res key */}
                  <div className="mt-6 p-4 rounded-xl bg-slate-950 border border-slate-800 text-left w-full relative">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Developer Sandbox API Key</span>
                    <div className="flex items-center justify-between gap-2 bg-slate-900 border border-slate-850 p-2.5 rounded-lg">
                      <code className="text-[11px] font-mono text-emerald-400 select-all overflow-hidden text-ellipsis whitespace-nowrap">{mockApiKey}</code>
                      <button
                        onClick={handleCopyKey}
                        className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white shrink-0"
                        title="Copy Key"
                      >
                        {copiedKey ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 w-full">
                    <button
                      onClick={handleCloseReset}
                      className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs rounded-xl hover:opacity-90 transition-all cursor-pointer"
                    >
                      Enter Administration Panel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center w-full">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Demo Scheduled Successfully!</h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    A Google Meet invitation and calendar block have been dispatched to <strong className="text-slate-700 dark:text-slate-200">{email}</strong>.
                  </p>

                  <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-left w-full">
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Demo Session Information</span>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold">{demoDate} @ {demoTime} (UTC-5)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-blue-500" />
                        <span>Assigned Specialist: <strong>David Vance (Lead Architect)</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-blue-500" />
                        <span>Meeting agenda focused on: <strong>{demoInterest}</strong></span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCloseReset}
                    className="mt-6 w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs rounded-xl hover:opacity-90 transition-all cursor-pointer"
                  >
                    Done / Close Calendar
                  </button>
                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
