import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, 
  TrendingUp, 
  Users, 
  Truck, 
  Gift, 
  Search, 
  Plus, 
  ShoppingCart, 
  Barcode, 
  Printer, 
  Check, 
  Trash2, 
  Copy, 
  Sparkles, 
  RefreshCw, 
  Zap, 
  DollarSign, 
  Ticket, 
  AlertTriangle, 
  Send,
  Sliders,
  Award,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { DashboardTab, TestimonialItem } from '../types';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'VIP';
  points: number;
  historyCount: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Gaming' | 'Vouchers' | 'Prepaid';
  stock: number;
  color: string;
  codePrefix: string;
}

interface Supplier {
  id: string;
  name: string;
  apiStatus: 'Connected' | 'Degraded' | 'Offline';
  ping: number;
  reserveKeys: number;
  category: string;
}

export default function InteractiveDashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('pos');
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('dark');

  // --- POS State ---
  const initialProducts: Product[] = [
    { id: 'p1', name: 'Steam Wallet $20', price: 20.00, category: 'Gaming', stock: 154, color: 'bg-sky-500', codePrefix: 'STEAM' },
    { id: 'p2', name: 'PlayStation $50', price: 50.00, category: 'Gaming', stock: 82, color: 'bg-blue-600', codePrefix: 'PSN' },
    { id: 'p3', name: 'Google Play $25', price: 25.00, category: 'Vouchers', stock: 240, color: 'bg-emerald-500', codePrefix: 'GPLAY' },
    { id: 'p4', name: 'Apple Gift Card $15', price: 15.00, category: 'Vouchers', stock: 110, color: 'bg-slate-800', codePrefix: 'APPLE' },
    { id: 'p5', name: 'Xbox Live Gold $25', price: 25.00, category: 'Gaming', stock: 67, color: 'bg-green-600', codePrefix: 'XBOX' },
    { id: 'p6', name: 'Netflix Premium $30', price: 30.00, category: 'Prepaid', stock: 95, color: 'bg-red-600', codePrefix: 'NFLX' },
  ];

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [posSearch, setPosSearch] = useState('');
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>('c1');
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(false);
  const [checkoutReceipt, setCheckoutReceipt] = useState<{
    txId: string;
    items: { name: string; price: number; qty: number }[];
    subtotal: number;
    discount: number;
    total: number;
    pointsEarned: number;
    generatedCodes: string[];
    timestamp: string;
  } | null>(null);

  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'processing' | 'done'>('idle');

  // --- CRM / Customer State ---
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 'c1', name: 'Alex Rivera', email: 'alex@gamerhq.com', phone: '+1 (555) 392-1082', tier: 'VIP', points: 2450, historyCount: 38 },
    { id: 'c2', name: 'Jane Cooper', email: 'jane.cooper@mail.com', phone: '+1 (555) 283-9182', tier: 'Gold', points: 1250, historyCount: 22 },
    { id: 'c3', name: 'Marcus Brody', email: 'marcus.b@retailcorp.net', phone: '+1 (555) 902-1244', tier: 'Silver', points: 620, historyCount: 12 },
    { id: 'c4', name: 'Emily Chen', email: 'emily.chen@techie.io', phone: '+1 (555) 120-4491', tier: 'Bronze', points: 150, historyCount: 4 },
  ]);

  const [crmSearch, setCrmSearch] = useState('');
  const [selectedCrmCustomer, setSelectedCrmCustomer] = useState<Customer | null>(null);
  const [promoMessage, setPromoMessage] = useState('Enjoy 10% off your next digital voucher on us!');
  const [promoStatus, setPromoStatus] = useState<string | null>(null);
  
  // Add Customer Form
  const [newCustName, setNewCustName] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');
  const [newCustTier, setNewCustTier] = useState<'Bronze' | 'Silver' | 'Gold' | 'VIP'>('Bronze');
  const [custAddSuccess, setCustAddSuccess] = useState(false);

  // --- Supplier State ---
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: 's1', name: 'Valve Digital Distribution', apiStatus: 'Connected', ping: 12, reserveKeys: 452, category: 'Steam Keys' },
    { id: 's2', name: 'PlayStation Network Hub', apiStatus: 'Connected', ping: 18, reserveKeys: 128, category: 'PSN Vouchers' },
    { id: 's3', name: 'Google Play API V2', apiStatus: 'Connected', ping: 25, reserveKeys: 890, category: 'Gift Cards' },
    { id: 's4', name: 'Razer Gold Pins Global', apiStatus: 'Connected', ping: 9, reserveKeys: 3410, category: 'Gaming Codes' },
  ]);
  const [replenishingSupplier, setReplenishingSupplier] = useState<string | null>(null);

  // --- Rewards & Loyalty Config ---
  const [pointsRatio, setPointsRatio] = useState<number>(10); // $1 = 10 points
  const [manualAdjustmentPoints, setManualAdjustmentPoints] = useState<number>(50);
  const [rewardFeedback, setRewardFeedback] = useState<string | null>(null);

  // --- Analytics State ---
  const [analyticsTimeframe, setAnalyticsTimeframe] = useState<'today' | '7days' | '30days'>('7days');
  const [simulatedSales, setSimulatedSales] = useState<{ id: string; name: string; total: number; time: string }[]>([
    { id: 'tx-8831', name: 'Steam Wallet $20', total: 20.00, time: '2 mins ago' },
    { id: 'tx-8830', name: 'Apple Gift Card $15', total: 15.00, time: '14 mins ago' },
    { id: 'tx-8829', name: 'Netflix Premium $30', total: 60.00, time: '1 hour ago' },
    { id: 'tx-8828', name: 'PlayStation $50', total: 50.00, time: '2 hours ago' },
  ]);

  // Derived metrics incorporating any live sales the user finishes in the POS tab!
  const userAddedTotal = useMemo(() => {
    return simulatedSales
      .filter(s => s.id.startsWith('user-'))
      .reduce((sum, item) => sum + item.total, 0);
  }, [simulatedSales]);

  const userAddedCount = useMemo(() => {
    return simulatedSales.filter(s => s.id.startsWith('user-')).length;
  }, [simulatedSales]);

  const stats = useMemo(() => {
    const baseRev = analyticsTimeframe === 'today' ? 1420 : analyticsTimeframe === '7days' ? 12480 : 48250;
    const baseCodes = analyticsTimeframe === 'today' ? 42 : analyticsTimeframe === '7days' ? 382 : 1432;
    const baseCustomers = analyticsTimeframe === 'today' ? 8 : analyticsTimeframe === '7days' ? 48 : 212;

    return {
      revenue: baseRev + userAddedTotal,
      codesSold: baseCodes + userAddedCount,
      activeLoyalty: baseCustomers,
      netMargin: '18.4%'
    };
  }, [analyticsTimeframe, userAddedTotal, userAddedCount]);

  // SVG Chart points based on timeframes
  const chartPoints = useMemo(() => {
    if (analyticsTimeframe === 'today') {
      return [
        { label: '08:00', val: 120 },
        { label: '10:00', val: 240 },
        { label: '12:00', val: 410 },
        { label: '14:00', val: 320 },
        { label: '16:00', val: 560 + userAddedTotal },
        { label: '18:00', val: 480 },
      ];
    } else if (analyticsTimeframe === '7days') {
      return [
        { label: 'Mon', val: 1400 },
        { label: 'Tue', val: 1800 },
        { label: 'Wed', val: 1200 },
        { label: 'Thu', val: 2100 },
        { label: 'Fri', val: 2600 + userAddedTotal },
        { label: 'Sat', val: 3100 },
        { label: 'Sun', val: 2800 },
      ];
    } else {
      return [
        { label: 'Week 1', val: 11200 },
        { label: 'Week 2', val: 14500 },
        { label: 'Week 3', val: 12100 + userAddedTotal },
        { label: 'Week 4', val: 16800 },
      ];
    }
  }, [analyticsTimeframe, userAddedTotal]);

  const maxChartValue = useMemo(() => {
    const vals = chartPoints.map(p => p.val);
    return Math.max(...vals, 100) * 1.15;
  }, [chartPoints]);

  // --- Handlers & Actions ---

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const handleUpdateQty = (prodId: string, increment: boolean) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === prodId) {
          const newQty = increment ? item.qty + 1 : item.qty - 1;
          return { ...item, qty: newQty };
        }
        return item;
      }).filter(item => item.qty > 0);
    });
  };

  const handleRemoveFromCart = (prodId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== prodId));
  };

  // Simulate Barcode Scanner scan
  const handleSimulateBarcodeScan = () => {
    const randProd = products[Math.floor(Math.random() * products.length)];
    handleAddToCart(randProd);
    
    // Play a friendly scan synthetic beep sound!
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // Audio context might be blocked or unsupported in iframe, ignore gracefully
    }
  };

  const activeCustomerObj = useMemo(() => {
    return customers.find(c => c.id === selectedCustomer) || customers[0];
  }, [selectedCustomer, customers]);

  // Subtotal calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  }, [cart]);

  const loyaltyDiscount = useMemo(() => {
    if (!useLoyaltyPoints) return 0;
    // Let's say 200 points = $5 discount, up to max subtotal
    const pointsAvailable = activeCustomerObj?.points || 0;
    const maxPointsToUse = Math.min(pointsAvailable, Math.floor(cartSubtotal * 40)); // limit discount
    const discountAmount = parseFloat(((Math.floor(maxPointsToUse / 100) * 2.50)).toFixed(2));
    return Math.min(discountAmount, cartSubtotal);
  }, [useLoyaltyPoints, activeCustomerObj, cartSubtotal]);

  const cartTotal = useMemo(() => {
    return Math.max(0, cartSubtotal - loyaltyDiscount);
  }, [cartSubtotal, loyaltyDiscount]);

  // Complete POS sale
  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStatus('processing');

    setTimeout(() => {
      const txId = `user-tx-${Math.floor(Math.random() * 90000 + 10000)}`;
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      
      // Generate randomized voucher PINs for each product
      const generatedCodes: string[] = [];
      cart.forEach(item => {
        for (let i = 0; i < item.qty; i++) {
          const blocks = Array.from({ length: 3 }, () => 
            Math.random().toString(36).substring(2, 6).toUpperCase()
          );
          generatedCodes.push(`${item.product.codePrefix}-${blocks.join('-')}`);
        }
      });

      const ptsEarned = Math.floor(cartTotal * (pointsRatio / 10));

      setCheckoutReceipt({
        txId,
        items: cart.map(i => ({ name: i.product.name, price: i.product.price, qty: i.qty })),
        subtotal: cartSubtotal,
        discount: loyaltyDiscount,
        total: cartTotal,
        pointsEarned: ptsEarned,
        generatedCodes,
        timestamp
      });

      // Update customers loyalty points & history
      setCustomers(prev => prev.map(c => {
        if (c.id === selectedCustomer) {
          const usedPoints = useLoyaltyPoints ? Math.floor(loyaltyDiscount * 40) : 0;
          return {
            ...c,
            points: Math.max(0, c.points - usedPoints + ptsEarned),
            historyCount: c.historyCount + 1
          };
        }
        return c;
      }));

      // Update digital product stocks in store catalog
      setProducts(prev => prev.map(p => {
        const cartItem = cart.find(ci => ci.product.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.qty) };
        }
        return p;
      }));

      // Append to sales timeline for Analytics Tab
      setSimulatedSales(prev => [
        {
          id: txId,
          name: cart.length === 1 ? cart[0].product.name : `${cart[0].product.name} + ${cart.length - 1} items`,
          total: cartTotal,
          time: 'Just now'
        },
        ...prev
      ]);

      // Reset cart and statuses
      setCart([]);
      setUseLoyaltyPoints(false);
      setCheckoutStatus('done');
    }, 1200);
  };

  // Add customer
  const handleAddCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustEmail) return;

    const newCust: Customer = {
      id: `c-${Date.now()}`,
      name: newCustName,
      email: newCustEmail,
      phone: newCustPhone || '+1 (555) ' + Math.floor(Math.random() * 900 + 100) + '-' + Math.floor(Math.random() * 9000 + 1000),
      tier: newCustTier,
      points: newCustTier === 'VIP' ? 2000 : newCustTier === 'Gold' ? 1000 : newCustTier === 'Silver' ? 500 : 100,
      historyCount: 0
    };

    setCustomers(prev => [...prev, newCust]);
    setNewCustName('');
    setNewCustEmail('');
    setNewCustPhone('');
    setNewCustTier('Bronze');
    setCustAddSuccess(true);
    setTimeout(() => setCustAddSuccess(false), 3000);
  };

  // Trigger supplier keys reorder
  const handleReplenishKeys = (supplierId: string) => {
    setReplenishingSupplier(supplierId);
    
    setTimeout(() => {
      setSuppliers(prev => prev.map(s => {
        if (s.id === supplierId) {
          return { ...s, reserveKeys: s.reserveKeys + 1000, apiStatus: 'Connected' };
        }
        return s;
      }));
      setReplenishingSupplier(null);
    }, 1500);
  };

  // Copy PIN code clipboard simulator helper
  const handleCopyCodeSimulate = (code: string) => {
    navigator.clipboard?.writeText(code);
    // Visual alert or toast could show, but keep it clean inside the receipt
  };

  // Send Targeted CRM Promos
  const handleSendPromo = () => {
    if (!selectedCrmCustomer) return;
    setPromoStatus('sending');
    setTimeout(() => {
      setPromoStatus('success');
      setTimeout(() => setPromoStatus(null), 3000);
    }, 1000);
  };

  // Manual points adjustment slider/rewards trigger
  const handleAdjustPointsManually = (cId: string, isAdd: boolean) => {
    const adjustment = isAdd ? manualAdjustmentPoints : -manualAdjustmentPoints;
    setCustomers(prev => prev.map(c => {
      if (c.id === cId) {
        const nextPts = Math.max(0, c.points + adjustment);
        // Calculate new Tier automatically
        let nextTier: 'Bronze' | 'Silver' | 'Gold' | 'VIP' = 'Bronze';
        if (nextPts >= 2000) nextTier = 'VIP';
        else if (nextPts >= 1000) nextTier = 'Gold';
        else if (nextPts >= 500) nextTier = 'Silver';
        
        return { ...c, points: nextPts, tier: nextTier };
      }
      return c;
    }));
    
    setRewardFeedback(`Successfully updated ${activeCustomerObj.name}'s loyalty ledger by ${adjustment > 0 ? '+' : ''}${adjustment} points.`);
    setTimeout(() => setRewardFeedback(null), 4000);
  };

  // Filter products for POS Search
  const filteredProducts = useMemo(() => {
    return products.filter(p => p.name.toLowerCase().includes(posSearch.toLowerCase()));
  }, [products, posSearch]);

  // Filter customers for CRM Search
  const filteredCustomers = useMemo(() => {
    return customers.filter(c => 
      c.name.toLowerCase().includes(crmSearch.toLowerCase()) || 
      c.email.toLowerCase().includes(crmSearch.toLowerCase())
    );
  }, [customers, crmSearch]);

  return (
    <section id="demo" className="py-24 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Badge */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Zap className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
            <span>Interactive Platform Playground</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Explore the Mobile Companion{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 italic">
              Back-Office Hub
            </span>
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-350">
            This live desktop portal operates in real-time sync with our mobile applications. Simulate sales processed on mobile registers, restock digital keys, search CRM records, and watch metrics update instantaneously.
          </p>
        </div>

        {/* Outer macOS-style Window Frame */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800/85 overflow-hidden transition-all duration-300">
          
          {/* Header OS Bar */}
          <div className="bg-slate-50 dark:bg-slate-950 px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-rose-500 block" />
              <span className="w-3.5 h-3.5 rounded-full bg-amber-400 block" />
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 block" />
              <span className="ml-3 text-xs font-mono text-slate-400 dark:text-slate-500 select-none">VoucherFlow Mobile Companion Portal v4.16</span>
            </div>

            {/* Simulated Live Mode Connection Indicators */}
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">POS Core Online</span>
            </div>
          </div>

          {/* Interactive Core Tabs */}
          <div className="flex flex-col lg:flex-row min-h-[600px]">
            
            {/* Sidebar Controls */}
            <div className="w-full lg:w-64 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-4 flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible">
              
              <button
                onClick={() => setActiveTab('pos')}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === 'pos'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Monitor className="h-4 w-4 shrink-0" />
                <span className="text-left">POS Terminal</span>
                {cart.length > 0 && (
                  <span className="ml-auto bg-amber-500 text-slate-950 font-bold px-1.5 py-0.5 text-[10px] rounded-full">
                    {cart.reduce((s,i) => s + i.qty, 0)}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === 'analytics'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <TrendingUp className="h-4 w-4 shrink-0" />
                <span className="text-left">Sales Analytics</span>
              </button>

              <button
                onClick={() => setActiveTab('crm')}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === 'crm'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Users className="h-4 w-4 shrink-0" />
                <span className="text-left">Customer (CRM)</span>
              </button>

              <button
                onClick={() => setActiveTab('supplier')}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === 'supplier'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Truck className="h-4 w-4 shrink-0" />
                <span className="text-left">Suppliers API</span>
              </button>

              <button
                onClick={() => setActiveTab('loyalty')}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  activeTab === 'loyalty'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Gift className="h-4 w-4 shrink-0" />
                <span className="text-left">Rewards & Loyalty</span>
              </button>

            </div>

            {/* Live Terminal Canvas Space */}
            <div className="flex-1 p-6 sm:p-8 bg-white dark:bg-slate-900 transition-colors text-slate-900 dark:text-white overflow-hidden">
              <AnimatePresence mode="wait">
                
                {/* 1. POS TERMINAL VIEW */}
                {activeTab === 'pos' && (
                  <motion.div
                    key="pos"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-8"
                  >
                    {/* Left side POS Grid & Search */}
                    <div className="xl:col-span-7 flex flex-col">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                          <input
                            type="text"
                            placeholder="Search digital cards/vouchers..."
                            value={posSearch}
                            onChange={(e) => setPosSearch(e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"
                          />
                        </div>

                        {/* Barcode scanner quick trigger */}
                        <button
                          onClick={handleSimulateBarcodeScan}
                          className="px-4 py-2.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-150 dark:border-indigo-900/50 rounded-xl text-xs font-bold hover:bg-indigo-100 dark:hover:bg-indigo-950/80 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs shrink-0"
                        >
                          <Barcode className="h-4 w-4" />
                          <span>Simulate Laser Scan</span>
                        </button>
                      </div>

                      {/* Products Listing Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {filteredProducts.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => handleAddToCart(p)}
                            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-950/40 transition-all text-left flex flex-col justify-between h-32 group cursor-pointer shadow-xs"
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className={`w-3.5 h-3.5 rounded-full ${p.color}`} />
                              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{p.category}</span>
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                                {p.name}
                              </h4>
                              <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100 dark:border-slate-850">
                                <span className="font-mono font-bold text-slate-900 dark:text-white">${p.price.toFixed(2)}</span>
                                <span className="text-[10px] text-slate-450">Stock: {p.stock}</span>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Right side POS Cart / Receipt View */}
                    <div className="xl:col-span-5 flex flex-col gap-6">
                      
                      {/* Cart Details */}
                      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col">
                        <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 flex items-center gap-2">
                          <ShoppingCart className="h-4 w-4" />
                          <span>Active Checkout Cart</span>
                        </h3>

                        {cart.length === 0 ? (
                          <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                            <ShoppingCart className="h-8 w-8 mx-auto mb-2 opacity-30" />
                            <p className="text-xs">No items in checkout. Click a card to sell or trigger the barcode laser scan!</p>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
                            {cart.map((item) => (
                              <div key={item.product.id} className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850">
                                <div className="text-left">
                                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">{item.product.name}</h4>
                                  <span className="text-[10px] font-mono text-slate-400">${item.product.price.toFixed(2)} each</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-1.5 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 p-0.5">
                                    <button 
                                      onClick={() => handleUpdateQty(item.product.id, false)}
                                      className="px-1.5 text-xs text-slate-500 hover:text-rose-500 font-bold"
                                    >
                                      -
                                    </button>
                                    <span className="text-xs font-mono font-bold w-4 text-center">{item.qty}</span>
                                    <button 
                                      onClick={() => handleUpdateQty(item.product.id, true)}
                                      className="px-1.5 text-xs text-slate-500 hover:text-emerald-500 font-bold"
                                    >
                                      +
                                    </button>
                                  </div>
                                  <button 
                                    onClick={() => handleRemoveFromCart(item.product.id)}
                                    className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Customer Loyalty linking */}
                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                          <div className="flex items-center justify-between gap-2">
                            <label className="text-xs font-semibold text-slate-500">Attach Customer:</label>
                            <select
                              value={selectedCustomer}
                              onChange={(e) => {
                                setSelectedCustomer(e.target.value);
                                setUseLoyaltyPoints(false);
                              }}
                              className="text-xs px-2 py-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-hidden"
                            >
                              {customers.map(c => (
                                <option key={c.id} value={c.id}>
                                  {c.name} ({c.points} pts - {c.tier})
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Points claim checkbox */}
                          {activeCustomerObj && activeCustomerObj.points >= 100 && cartSubtotal > 5 && (
                            <label className="flex items-center gap-2 cursor-pointer bg-blue-500/5 dark:bg-blue-500/10 p-2 rounded-xl border border-blue-500/20">
                              <input
                                type="checkbox"
                                checked={useLoyaltyPoints}
                                onChange={(e) => setUseLoyaltyPoints(e.target.checked)}
                                className="rounded text-blue-600 focus:ring-blue-500"
                              />
                              <div className="text-left">
                                <span className="block text-xs font-semibold text-blue-600 dark:text-blue-400">Redeem loyalty points</span>
                                <span className="block text-[10px] text-slate-400">Use points for a discount (Balance: {activeCustomerObj.points} pts)</span>
                              </div>
                            </label>
                          )}
                        </div>

                        {/* Totals panel */}
                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-sm font-semibold text-slate-500">
                          <div className="flex justify-between">
                            <span>Cart Subtotal:</span>
                            <span className="font-mono text-slate-850 dark:text-slate-100">${cartSubtotal.toFixed(2)}</span>
                          </div>
                          {loyaltyDiscount > 0 && (
                            <div className="flex justify-between text-emerald-500">
                              <span>Loyalty Points Discount:</span>
                              <span className="font-mono">-${loyaltyDiscount.toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-base font-bold text-slate-800 dark:text-white pt-2 border-t border-slate-150 dark:border-slate-850">
                            <span>Grand Total:</span>
                            <span className="font-mono text-blue-600 dark:text-blue-400">${cartTotal.toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Checkout Trigger button */}
                        <button
                          onClick={handleCheckout}
                          disabled={cart.length === 0 || checkoutStatus === 'processing'}
                          className="mt-5 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm rounded-xl cursor-pointer shadow-md hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          {checkoutStatus === 'processing' ? (
                            <>
                              <RefreshCw className="h-4 w-4 animate-spin" />
                              <span>Validating API Gateways...</span>
                            </>
                          ) : (
                            <>
                              <Printer className="h-4 w-4" />
                              <span>Generate Voucher PINs (${cartTotal.toFixed(2)})</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Checkout Receipt Success Popup Modal/Widget */}
                      {checkoutReceipt && checkoutStatus === 'done' && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-5 bg-neutral-900 text-white rounded-3xl border border-neutral-800 flex flex-col text-left relative overflow-hidden font-mono text-xs shadow-xl"
                        >
                          <div className="absolute top-2 right-2">
                            <button 
                              onClick={() => setCheckoutReceipt(null)} 
                              className="p-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-400"
                            >
                              ✕
                            </button>
                          </div>

                          <div className="text-center border-b border-dashed border-neutral-700 pb-4 mb-4">
                            <h3 className="font-bold text-sm text-yellow-400 tracking-wider">VOUCHERFLOW INSTANT PIN</h3>
                            <p className="text-[10px] text-neutral-400">STORE TERM: #99A1 | TXID: {checkoutReceipt.txId}</p>
                            <p className="text-[10px] text-neutral-400">{checkoutReceipt.timestamp}</p>
                          </div>

                          <div className="space-y-2 mb-4">
                            {checkoutReceipt.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-[11px]">
                                <span>{item.name} (x{item.qty})</span>
                                <span>${(item.price * item.qty).toFixed(2)}</span>
                              </div>
                            ))}
                            {checkoutReceipt.discount > 0 && (
                              <div className="flex justify-between text-emerald-400">
                                <span>REDEEMED POINTS DISCOUNT</span>
                                <span>-${checkoutReceipt.discount.toFixed(2)}</span>
                              </div>
                            )}
                            <div className="flex justify-between font-bold text-[12px] border-t border-neutral-800 pt-2 text-white">
                              <span>TOTAL PAID</span>
                              <span>${checkoutReceipt.total.toFixed(2)}</span>
                            </div>
                          </div>

                          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 mb-4 space-y-3">
                            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Activated PIN Codes (100% Genuine)</span>
                            {checkoutReceipt.generatedCodes.map((code, idx) => (
                              <div key={idx} className="flex items-center justify-between gap-2 py-1 border-b border-neutral-900 last:border-0">
                                <span className="font-bold text-[13px] text-emerald-400 tracking-wider select-all">{code}</span>
                                <button
                                  onClick={() => handleCopyCodeSimulate(code)}
                                  className="p-1 hover:bg-neutral-800 rounded text-slate-400 hover:text-white"
                                  title="Copy PIN Code"
                                >
                                  <Copy className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>

                          <div className="text-center">
                            <span className="inline-block bg-slate-800 text-yellow-400 text-[10px] px-2.5 py-1 rounded-full font-bold">
                              ★ Earned {checkoutReceipt.pointsEarned} Loyalty Points
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* 2. SALES ANALYTICS VIEW */}
                {activeTab === 'analytics' && (
                  <motion.div
                    key="analytics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Timeframe selector header */}
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-4">
                      <div className="text-left">
                        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Store Analytics Matrix</h3>
                        <p className="text-xs text-slate-400">Real-time consolidated statistics including custom live sandbox sales.</p>
                      </div>
                      <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl">
                        {(['today', '7days', '30days'] as const).map((time) => (
                          <button
                            key={time}
                            onClick={() => setAnalyticsTimeframe(time)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize cursor-pointer transition-all ${
                              analyticsTimeframe === time
                                ? 'bg-white dark:bg-slate-850 text-slate-900 dark:text-white shadow-xs'
                                : 'text-slate-400 hover:text-slate-700'
                            }`}
                          >
                            {time === '7days' ? '7 Days' : time === '30days' ? '30 Days' : 'Today'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* KPI row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      
                      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-950/20 text-left">
                        <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">Consolidated Gross</span>
                        <span className="block text-xl sm:text-2xl font-mono font-extrabold text-slate-900 dark:text-white mt-1">
                          ${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        {userAddedTotal > 0 && (
                          <span className="inline-block mt-1 text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                            +${userAddedTotal.toFixed(2)} in sandbox
                          </span>
                        )}
                      </div>

                      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-950/20 text-left">
                        <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Pin Dispatches</span>
                        <span className="block text-xl sm:text-2xl font-mono font-extrabold text-slate-900 dark:text-white mt-1">
                          {stats.codesSold}
                        </span>
                        {userAddedCount > 0 && (
                          <span className="inline-block mt-1 text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                            +{userAddedCount} keys issued
                          </span>
                        )}
                      </div>

                      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-950/20 text-left">
                        <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">CRM Registered Members</span>
                        <span className="block text-xl sm:text-2xl font-mono font-extrabold text-slate-900 dark:text-white mt-1">
                          {stats.activeLoyalty}
                        </span>
                        <span className="block text-[10px] text-slate-400 mt-1">98% Retention Rate</span>
                      </div>

                      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-950/20 text-left">
                        <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold">Net Operating Margin</span>
                        <span className="block text-xl sm:text-2xl font-mono font-extrabold text-slate-900 dark:text-white mt-1">
                          {stats.netMargin}
                        </span>
                        <span className="block text-[10px] text-emerald-500 font-bold mt-1">Industry-leading</span>
                      </div>

                    </div>

                    {/* Chart & Live Log grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                      
                      {/* SVG Line Chart */}
                      <div className="lg:col-span-8 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-950/10 text-left flex flex-col justify-between">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-4">Gross Revenue Chart</h4>
                        
                        {/* Custom Pure SVG Responsive Graph */}
                        <div className="w-full h-48 relative">
                          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>

                            {/* Grid lines */}
                            <line x1="0" y1="20" x2="500" y2="20" stroke="#475569" strokeOpacity="0.08" strokeDasharray="3 3" />
                            <line x1="0" y1="70" x2="500" y2="70" stroke="#475569" strokeOpacity="0.08" strokeDasharray="3 3" />
                            <line x1="0" y1="120" x2="500" y2="120" stroke="#475569" strokeOpacity="0.08" strokeDasharray="3 3" />

                            {/* Line path builder */}
                            {chartPoints.length > 0 && (
                              <>
                                {/* Closed Area for Gradient Fill */}
                                <path
                                  d={`
                                    M 0 150
                                    ${chartPoints.map((p, idx) => {
                                      const x = (idx / (chartPoints.length - 1)) * 500;
                                      const y = 150 - (p.val / maxChartValue) * 130;
                                      return `L ${x} ${y}`;
                                    }).join(' ')}
                                    L 500 150 Z
                                  `}
                                  fill="url(#chartGradient)"
                                />

                                {/* Glowing Line */}
                                <path
                                  d={chartPoints.map((p, idx) => {
                                    const x = (idx / (chartPoints.length - 1)) * 500;
                                    const y = 150 - (p.val / maxChartValue) * 130;
                                    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                                  }).join(' ')}
                                  fill="none"
                                  stroke="#3b82f6"
                                  strokeWidth="3.5"
                                  strokeLinecap="round"
                                />

                                {/* Data circle highlights */}
                                {chartPoints.map((p, idx) => {
                                  const x = (idx / (chartPoints.length - 1)) * 500;
                                  const y = 150 - (p.val / maxChartValue) * 130;
                                  return (
                                    <circle
                                      key={idx}
                                      cx={x}
                                      cy={y}
                                      r="4.5"
                                      fill="#ffffff"
                                      stroke="#3b82f6"
                                      strokeWidth="3"
                                      className="hover:r-6 cursor-pointer"
                                    />
                                  );
                                })}
                              </>
                            )}
                          </svg>
                        </div>

                        {/* Chart labels bottom Row */}
                        <div className="flex justify-between mt-3 px-1 text-[10px] font-semibold text-slate-400">
                          {chartPoints.map((p, idx) => (
                            <span key={idx}>{p.label}</span>
                          ))}
                        </div>
                      </div>

                      {/* Live Transaction list */}
                      <div className="lg:col-span-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-left flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Live Dispatch Stream</h4>
                          <div className="space-y-3.5 max-h-[170px] overflow-y-auto pr-1">
                            {simulatedSales.map((sale) => (
                              <div key={sale.id} className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 last:border-0">
                                <div className="text-left">
                                  <span className="block font-bold text-[11px] text-slate-800 dark:text-slate-200">{sale.name}</span>
                                  <span className="text-[10px] text-slate-400">{sale.time}</span>
                                </div>
                                <div className="text-right">
                                  <span className="block font-mono font-bold text-xs text-blue-600 dark:text-blue-400">${sale.total.toFixed(2)}</span>
                                  <span className="text-[9px] px-1 py-0.5 bg-emerald-500/15 text-emerald-500 rounded font-bold uppercase tracking-wider">SUCCESS</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* 3. CUSTOMER CRM VIEW */}
                {activeTab === 'crm' && (
                  <motion.div
                    key="crm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-8"
                  >
                    {/* Left: Active Customers List */}
                    <div className="xl:col-span-7 flex flex-col">
                      <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                        <input
                          type="text"
                          placeholder="Search customer base by name, email..."
                          value={crmSearch}
                          onChange={(e) => setCrmSearch(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"
                        />
                      </div>

                      {/* Customer List */}
                      <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                        {filteredCustomers.map((cust) => (
                          <div
                            key={cust.id}
                            onClick={() => {
                              setSelectedCrmCustomer(cust);
                              setSelectedCustomer(cust.id); // sync POS selection too
                            }}
                            className={`p-3.5 rounded-2xl border transition-all text-left flex items-center justify-between cursor-pointer ${
                              selectedCrmCustomer?.id === cust.id
                                ? 'border-blue-500 bg-blue-500/5 dark:bg-blue-500/10'
                                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:border-slate-350 dark:hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">
                                {cust.name.split(' ').map(n=>n[0]).join('')}
                              </div>
                              <div>
                                <h4 className="font-bold text-xs text-slate-850 dark:text-slate-200">{cust.name}</h4>
                                <span className="text-[10px] text-slate-400 block">{cust.email}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                                cust.tier === 'VIP' ? 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300' :
                                cust.tier === 'Gold' ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300' :
                                cust.tier === 'Silver' ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300' :
                                'bg-neutral-100 dark:bg-neutral-900 text-neutral-600'
                              }`}>
                                {cust.tier} Member
                              </span>
                              <span className="block text-xs font-mono text-slate-500 mt-1">{cust.points} Pts</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right: Selected Customer Admin Control & Add Form */}
                    <div className="xl:col-span-5 flex flex-col gap-6">
                      
                      {/* Customer Details control */}
                      {selectedCrmCustomer ? (
                        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-col text-left">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Customer Record Sheet</h4>
                          <div className="mb-4">
                            <span className="block text-sm font-bold text-slate-800 dark:text-slate-100">{selectedCrmCustomer.name}</span>
                            <span className="text-xs text-slate-400">{selectedCrmCustomer.phone}</span>
                            <div className="grid grid-cols-2 gap-4 mt-3 bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-150 dark:border-slate-850">
                              <div>
                                <span className="text-[10px] text-slate-400 block uppercase">Total Transactions</span>
                                <span className="text-sm font-bold font-mono">{selectedCrmCustomer.historyCount} orders</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-slate-400 block uppercase">Member Point Balance</span>
                                <span className="text-sm font-bold font-mono text-blue-600 dark:text-blue-400">{selectedCrmCustomer.points} pts</span>
                              </div>
                            </div>
                          </div>

                          {/* Trigger Promotions tool */}
                          <div className="pt-3 border-t border-slate-200 dark:border-slate-850">
                            <label className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Send Targeted Promotion Campaign</label>
                            <textarea
                              rows={2}
                              value={promoMessage}
                              onChange={(e) => setPromoMessage(e.target.value)}
                              className="w-full text-xs p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-hidden"
                            />
                            <button
                              onClick={handleSendPromo}
                              disabled={promoStatus === 'sending'}
                              className="mt-2 w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-850"
                            >
                              {promoStatus === 'sending' ? (
                                <>
                                  <RefreshCw className="h-3 w-3 animate-spin" />
                                  <span>Dispatching Email/SMS Campaign...</span>
                                </>
                              ) : promoStatus === 'success' ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-500" />
                                  <span className="text-emerald-500">Sent Successfully!</span>
                                </>
                              ) : (
                                <>
                                  <Send className="h-3 w-3" />
                                  <span>Send Custom Promotion Voucher</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-slate-400">
                          <Users className="h-6 w-6 mx-auto mb-1 opacity-40" />
                          <p className="text-xs">Click a customer from the roster on the left to review metrics and execute marketing actions.</p>
                        </div>
                      )}

                      {/* Add Customer Form */}
                      <form onSubmit={handleAddCustomerSubmit} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-left">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Register New Customer</h4>
                        
                        <div className="space-y-3">
                          <div>
                            <input
                              required
                              type="text"
                              placeholder="Full Name *"
                              value={newCustName}
                              onChange={(e) => setNewCustName(e.target.value)}
                              className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:outline-hidden"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              required
                              type="email"
                              placeholder="Email Address *"
                              value={newCustEmail}
                              onChange={(e) => setNewCustEmail(e.target.value)}
                              className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:outline-hidden"
                            />
                            <input
                              type="tel"
                              placeholder="Phone Number"
                              value={newCustPhone}
                              onChange={(e) => setNewCustPhone(e.target.value)}
                              className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:outline-hidden"
                            />
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Membership Tier:</label>
                            <select
                              value={newCustTier}
                              onChange={(e) => setNewCustTier(e.target.value as any)}
                              className="text-xs px-2 py-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                            >
                              <option value="Bronze">Bronze (100 Pts bonus)</option>
                              <option value="Silver">Silver (500 Pts bonus)</option>
                              <option value="Gold">Gold (1000 Pts bonus)</option>
                              <option value="VIP">VIP (2000 Pts bonus)</option>
                            </select>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                          >
                            Add To Store CRM DB
                          </button>

                          {custAddSuccess && (
                            <span className="block text-center text-[11px] font-bold text-emerald-500 animate-pulse mt-1">
                              ✓ Successfully Added. Customer Synced!
                            </span>
                          )}
                        </div>
                      </form>

                    </div>
                  </motion.div>
                )}

                {/* 4. SUPPLIER MANAGEMENT VIEW */}
                {activeTab === 'supplier' && (
                  <motion.div
                    key="supplier"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="text-left border-b border-slate-100 dark:border-slate-850 pb-4">
                      <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Active Digital Supplier Gateways</h3>
                      <p className="text-xs text-slate-400">VoucherFlow queries these global distributors directly to pull activation codes as soon as sales complete.</p>
                    </div>

                    {/* Low stock Alert callout */}
                    <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 flex items-center gap-3 text-left">
                      <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                      <div>
                        <span className="block text-xs font-bold text-amber-800 dark:text-amber-400">Attention Required: Key stock low on PlayStation hub</span>
                        <span className="block text-[10px] text-slate-400">PlayStation Reserve keys are at 128 (Threshold: 150). Replenish API pool to avoid transactional checkout disruptions.</span>
                      </div>
                    </div>

                    {/* Suppliers list */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {suppliers.map((s) => (
                        <div key={s.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-left flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{s.category}</span>
                              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded-md text-[9px] font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block" />
                                {s.apiStatus}
                              </span>
                            </div>

                            <h4 className="font-bold text-sm text-slate-850 dark:text-slate-150">{s.name}</h4>
                            
                            <div className="grid grid-cols-2 gap-4 mt-4 bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-150 dark:border-slate-850">
                              <div>
                                <span className="block text-[9px] text-slate-400 uppercase">Response Latency</span>
                                <span className="font-mono text-xs font-bold">{s.ping} ms</span>
                              </div>
                              <div>
                                <span className="block text-[9px] text-slate-400 uppercase">Active Reserve Keys</span>
                                <span className={`font-mono text-xs font-bold ${s.reserveKeys < 150 ? 'text-amber-500' : 'text-slate-900 dark:text-white'}`}>
                                  {s.reserveKeys.toLocaleString()} keys
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleReplenishKeys(s.id)}
                            disabled={replenishingSupplier === s.id}
                            className="mt-4 w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {replenishingSupplier === s.id ? (
                              <>
                                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                                <span>Securing SSL & Fetching Keys...</span>
                              </>
                            ) : (
                              <>
                                <RefreshCw className="h-3.5 w-3.5" />
                                <span>Bulk Reorder 1,000 Keys (API Fetch)</span>
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 5. REWARDS & LOYALTY VIEW */}
                {activeTab === 'loyalty' && (
                  <motion.div
                    key="loyalty"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 xl:grid-cols-12 gap-8"
                  >
                    {/* Left: Settings config */}
                    <div className="xl:col-span-7 flex flex-col text-left">
                      <div className="border-b border-slate-100 dark:border-slate-850 pb-4 mb-6">
                        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-sans">Loyalty Rule Engine</h3>
                        <p className="text-xs text-slate-400">Configure point accumulation ratios, redemption multipliers, and core tier benchmarks.</p>
                      </div>

                      <div className="space-y-6">
                        {/* Point slider */}
                        <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-850">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Reward Accumulation Ratio</span>
                            <span className="text-xs font-mono font-bold bg-indigo-500/10 text-indigo-500 px-2 py-0.5 rounded">
                              $1 Spent = {pointsRatio} Points
                            </span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="25"
                            step="5"
                            value={pointsRatio}
                            onChange={(e) => setPointsRatio(Number(e.target.value))}
                            className="w-full accent-blue-600 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                          />
                          <p className="text-[10px] text-slate-400 mt-2">Adjust points dynamically; all POS transactions will immediately compute reward margins based on this percentage.</p>
                        </div>

                        {/* Tiers listing */}
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Customer Membership Levels</label>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                              <span className="block text-xs font-bold">VIP Elite Level</span>
                              <span className="block text-[10px] text-slate-450 mt-0.5">Threshold: 2,000+ Points</span>
                              <span className="inline-block mt-2 text-[9px] text-purple-600 dark:text-purple-400 font-bold bg-purple-500/5 px-2 py-0.5 rounded">
                                Benefit: 5.0% flat cashback
                              </span>
                            </div>
                            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                              <span className="block text-xs font-bold">Gold Level</span>
                              <span className="block text-[10px] text-slate-450 mt-0.5">Threshold: 1,000 - 1,999 Points</span>
                              <span className="inline-block mt-2 text-[9px] text-amber-600 dark:text-amber-400 font-bold bg-amber-500/5 px-2 py-0.5 rounded">
                                Benefit: 2.5% flat cashback
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Manual scanner ledger */}
                    <div className="xl:col-span-5 flex flex-col gap-6">
                      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-left flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">Manual Ledger Override</h4>
                          <span className="text-[11px] text-slate-450 block mb-3">Adjust reward sheets or mock-scan client memberships instantly.</span>
                          
                          <div className="space-y-4">
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Select Loyalty Customer</label>
                              <select
                                value={selectedCustomer}
                                onChange={(e) => setSelectedCustomer(e.target.value)}
                                className="w-full text-xs p-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg focus:outline-hidden"
                              >
                                {customers.map(c => (
                                  <option key={c.id} value={c.id}>
                                    {c.name} ({c.points} pts - {c.tier})
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Adjustment count controls */}
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Loyalty Adjustment Delta</label>
                              <div className="flex items-center gap-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-1 rounded-xl">
                                <button
                                  type="button"
                                  onClick={() => setManualAdjustmentPoints(Math.max(10, manualAdjustmentPoints - 10))}
                                  className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 rounded text-xs font-bold"
                                >
                                  -
                                </button>
                                <span className="font-mono text-xs font-bold flex-1 text-center">{manualAdjustmentPoints} pts</span>
                                <button
                                  type="button"
                                  onClick={() => setManualAdjustmentPoints(manualAdjustmentPoints + 10)}
                                  className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 rounded text-xs font-bold"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            {/* Trigger actions */}
                            <div className="grid grid-cols-2 gap-2 pt-2">
                              <button
                                type="button"
                                onClick={() => handleAdjustPointsManually(selectedCustomer, false)}
                                className="py-2.5 bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                              >
                                Deduct Points
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAdjustPointsManually(selectedCustomer, true)}
                                className="py-2.5 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                              >
                                Grant Points
                              </button>
                            </div>
                          </div>
                        </div>

                        {rewardFeedback && (
                          <div className="mt-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[11px] font-medium text-blue-600 dark:text-blue-400">
                            {rewardFeedback}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
