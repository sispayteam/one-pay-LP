import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, HelpCircle, ShieldCheck, Sparkles, Star } from 'lucide-react';

interface PricingProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
}

export default function Pricing({ onOpenTrial, onOpenDemo }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('annually');

  const plans = [
    {
      name: 'Starter Plan',
      priceMonthly: 39,
      priceAnnually: 31, // ~20% off
      description: 'Perfect for single convenience stores or boutique gaming lounges starting to sell digital codes.',
      features: [
        '1 Store Location / Register',
        'Standard Gift Card Catalog Access',
        'Basic Cloud POS Terminal',
        'Up to 150 CRM Loyalty Profiles',
        'Standard Receipt Printing Engine',
        '2.0% Digital API Surcharge',
        'Email & Help Center Support'
      ],
      cta: 'Start Starter Trial',
      popular: false,
      color: 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-950/20'
    },
    {
      name: 'Professional Plan',
      priceMonthly: 99,
      priceAnnually: 79,
      description: 'For growing multi-store retail companies selling high volumes of gaming vouchers and tracking loyalty metrics.',
      features: [
        'Up to 5 Store Locations & Registers',
        'Premium Gaming Vouchers Catalog (Steam, PSN)',
        'Barcode Scanning & Hardware Print support',
        'Unlimited Customer CRM Profiles & Tiers',
        'Advanced Analytics & PDF Report Exports',
        '0.5% Digital API Surcharge',
        '24/7 Priority Live Chat Support',
        'Low-Stock Automated SMS Alerts'
      ],
      cta: 'Start Professional Trial',
      popular: true,
      color: 'border-indigo-500 bg-indigo-500/5 dark:bg-indigo-500/10 shadow-xl relative'
    },
    {
      name: 'Enterprise Plan',
      priceMonthly: 249,
      priceAnnually: 199,
      description: 'For large supermarket networks, franchise brands, or online digital key bulk distribution agencies.',
      features: [
        'Unlimited Locations & Cash Registers',
        'Direct Custom Supplier API Keys Import',
        'Whitelabel Store-Branded Gift Cards',
        'Dedicated SLA & Private Cloud Servers',
        '0% Digital API Surcharge',
        'Full Webhook & Custom ERP Integrations',
        'Dedicated Account Manager',
        'Custom Reporting & Audit Logs'
      ],
      cta: 'Contact Sales / Demo',
      popular: false,
      color: 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-950/20'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Simple Billing Designed to{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
              Grow with Your Store
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
            Choose a plan that fits your current operational scale. No hidden installation fees or complex reseller margins. Tweak at any time.
          </p>

          {/* Toggle Switch */}
          <div className="mt-10 flex justify-center items-center gap-3">
            <span className={`text-sm font-semibold ${billingCycle === 'monthly' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annually' : 'monthly')}
              className="relative w-12 h-6 bg-blue-600 rounded-full p-1 cursor-pointer focus:outline-hidden"
              aria-label="Toggle billing cycle"
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200 ${billingCycle === 'annually' ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-semibold flex items-center gap-1.5 ${billingCycle === 'annually' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
              Billed Annually
              <span className="px-2 py-0.5 text-[10px] font-extrabold bg-emerald-500 text-white rounded-md uppercase">
                Save 20%
              </span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const currentPrice = billingCycle === 'annually' ? plan.priceAnnually : plan.priceMonthly;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
                className={`p-8 rounded-3xl border ${plan.color} flex flex-col justify-between transition-all duration-300`}
              >
                {/* Visual Popular Accent Header */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 text-white text-[11px] font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                    <Star className="h-3 w-3 fill-white" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                <div>
                  {/* Name and Description */}
                  <div className="text-left mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[48px]">{plan.description}</p>
                  </div>

                  {/* Price Row */}
                  <div className="text-left border-b border-slate-150 dark:border-slate-850 pb-6 mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold font-mono text-slate-900 dark:text-white">${currentPrice}</span>
                      <span className="text-sm text-slate-400 font-semibold">/ month</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      {billingCycle === 'annually' ? `Billed annually ($${currentPrice * 12}/year)` : 'Billed month-to-month'}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-4 mb-8">
                    <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 text-left uppercase tracking-widest">Included Capabilities</span>
                    <ul className="space-y-3.5 text-left text-xs text-slate-700 dark:text-slate-300">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <div className="p-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                            <Check className="h-3 w-3" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing CTA */}
                <button
                  onClick={plan.name.includes('Enterprise') ? onOpenDemo : onOpenTrial}
                  className={`w-full py-3.5 px-4 font-bold text-sm rounded-xl transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 hover:opacity-95 text-white shadow-lg shadow-blue-500/15'
                      : 'bg-slate-150 dark:bg-slate-850 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Money Back Guarantee Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-5 rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 max-w-xl mx-auto flex items-center gap-3 text-left shadow-xs"
        >
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">14-Day Risk-Free Trial Period</span>
            <span className="block text-[10px] text-slate-450 leading-relaxed">No credit card required to register. Change tiers or cancel your account with one click directly inside your settings panel anytime.</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
