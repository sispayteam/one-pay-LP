import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Gamepad2, 
  Smartphone, 
  Users, 
  Truck, 
  Boxes, 
  Gift, 
  TrendingUp, 
  Sparkles, 
  ScanBarcode, 
  Printer, 
  UserCheck, 
  FileText, 
  BellRing, 
  Award, 
  Layers 
} from 'lucide-react';

export default function Features() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Features' },
    { id: 'pos', name: 'Mobile POS' },
    { id: 'inventory', name: 'Operations' },
    { id: 'marketing', name: 'Mobile Growth' },
  ];

  const featuresList = [
    {
      id: 'digital',
      title: 'Pocket Digital Sales',
      category: 'pos',
      icon: Gamepad2,
      color: 'text-indigo-600 dark:text-indigo-400',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/40',
      borderColor: 'hover:border-indigo-500/30',
      badge: 'High Margin',
      bulletPoints: [
        'Sell digital gaming pins and codes instantly from your phone',
        'Direct API link with global digital catalog distributors',
        'Auto-activation on popular game publishers',
        'Instant copy-paste voucher delivery'
      ]
    },
    {
      id: 'pos',
      title: 'Pocket POS Register',
      category: 'pos',
      icon: Smartphone,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/40',
      borderColor: 'hover:border-blue-500/30',
      badge: 'Mobile First',
      bulletPoints: [
        'Zero-clutter touchscreen checkout interface',
        'Instant barcode scanning using your phone camera',
        'Automated Bluetooth printer pairing & receipt output',
        'Mobile cash, card, and digital wallet split checks'
      ]
    },
    {
      id: 'crm',
      title: 'On-the-Go CRM Profiles',
      category: 'marketing',
      icon: Users,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-950/40',
      borderColor: 'hover:border-purple-500/30',
      badge: 'Retention',
      bulletPoints: [
        'Keep client details handy for prompt voucher SMS delivery',
        'Track purchase history and custom brand preferences',
        'Interactive QR code scanning for digital loyalty cards',
        'Quick messaging templates via WhatsApp & SMS'
      ]
    },
    {
      id: 'supplier',
      title: 'Supply Chain Operations',
      category: 'inventory',
      icon: Truck,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/40',
      borderColor: 'hover:border-amber-500/30',
      badge: 'Procurement',
      bulletPoints: [
        'Central distributor database loaded on your device',
        'One-tap stock replenishment from mobile screen',
        'Instant distributor invoice generation (PDF format)',
        'Reseller SLA status tracking & auto-alerts'
      ]
    },
    {
      id: 'inventory',
      title: 'Handheld Stock Sync',
      category: 'inventory',
      icon: Boxes,
      color: 'text-sky-600 dark:text-sky-400',
      bgColor: 'bg-sky-50 dark:bg-sky-950/40',
      borderColor: 'hover:border-sky-500/30',
      badge: 'Automation',
      bulletPoints: [
        'Monitor digital code limits and physical stock on the fly',
        'Real-time key balance status and push warnings',
        'Assign and transfer stock between retail branch locations',
        'Scan inventory items with device camera to restock'
      ]
    },
    {
      id: 'loyalty',
      title: 'Apple & Google Wallet Passes',
      category: 'marketing',
      icon: Gift,
      color: 'text-rose-600 dark:text-rose-400',
      bgColor: 'bg-rose-50 dark:bg-rose-950/40',
      borderColor: 'hover:border-rose-500/30',
      badge: 'Gamified',
      bulletPoints: [
        'Reward points accrued instantly with mobile sales',
        'Generate custom QR membership passes',
        'Seamless push notification reminders for loyal clients',
        'Tiered badges (Silver, Gold, VIP) display'
      ]
    },
    {
      id: 'analytics',
      title: 'Handheld Sales Metrics',
      category: 'inventory',
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
      borderColor: 'hover:border-emerald-500/30',
      badge: 'Insights',
      bulletPoints: [
        'Swipe-to-refresh sales reports & daily profit indicators',
        'Real-time cash-on-hand tracker and cashier logs',
        'Daily reports delivered via notification at closing time',
        'Product demand forecasts directly on the app main board'
      ]
    }
  ];

  const filteredFeatures = activeCategory === 'all'
    ? featuresList
    : featuresList.filter(f => f.category === activeCategory);

  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Robust Feature Set</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Built to Handle Traditional Retail &{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
              On-Demand Digital Catalogues
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
            Ditch the bulky desktop terminals and fragile cash registers. One lightweight app unites digital voucher distributors, instant camera scanning, and bluetooth ticket printing directly in your hand.
          </p>
        </motion.div>

        {/* Category Selector Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center items-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-750'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredFeatures.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`p-6 sm:p-8 rounded-3xl border border-slate-150 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/30 transition-all duration-300 group flex flex-col justify-between ${feature.borderColor} hover:shadow-xl dark:hover:bg-slate-950/50 hover:-translate-y-1`}
              >
                <div>
                  {/* Top line containing Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3.5 rounded-2xl ${feature.bgColor} ${feature.color} border border-slate-200/50 dark:border-slate-800/30`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    {feature.badge && (
                      <span className="px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-250 dark:border-slate-700/50 rounded-lg">
                        {feature.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 text-left group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Bullets list */}
                  <ul className="space-y-3.5 text-left text-sm text-slate-600 dark:text-slate-300">
                    {feature.bulletPoints.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <span className="inline-flex w-1.5 h-1.5 rounded-full bg-indigo-500/80 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Dynamic bottom callout */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-blue-600/5 via-indigo-600/5 to-purple-600/5 border border-indigo-100 dark:border-indigo-950 flex flex-col md:flex-row items-center justify-between gap-6 text-left"
        >
          <div className="max-w-2xl">
            <h4 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-500" />
              On-The-Go Instant API Activation
            </h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              When a code is sold on your mobile phone, we query the gaming networks instantly via secured, fail-safe API routers. Your stock is replenished just-in-time and codes are dispatched immediately via instant SMS or WhatsApp.
            </p>
          </div>
          <a
            href="#demo"
            className="px-6 py-3 rounded-xl bg-white dark:bg-slate-900 text-sm font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 shadow-xs hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            Explore Interactive Demo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
