import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveDashboard from './components/InteractiveDashboard';
import TargetAudience from './components/TargetAudience';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FloatingContactFAB from './components/FloatingContactFAB';
import FinalCTA from './components/FinalCTA';
import InteractiveModals from './components/InteractiveModals';
import { Cpu, Github, Twitter, Linkedin, HelpCircle, ShieldCheck } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}

function MainAppContent() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalType, setModalType] = useState<'trial' | 'demo'>('trial');
  const { language, t, dir } = useLanguage();

  // Apply dark mode styling class globally to the HTML node
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOpenTrial = () => {
    setModalType('trial');
    setModalOpen(true);
  };

  const handleOpenDemo = () => {
    setModalType('demo');
    setModalOpen(true);
  };

  const currentYear = new Date().getFullYear();

  // Footer translations helper
  const footerDesc = language === 'ar' 
    ? 'الجيل القادم من أنظمة كاشير ونقاط البيع السحابية المخصصة لمتاجر الألعاب والإلكترونيات ومحلات البقالة الذكية حول العالم.'
    : language === 'fr'
    ? 'La nouvelle génération de caisse POS cloud et d\'activation de cartes cadeaux conçue pour les boutiques de jeux, d\'électronique et supérettes.'
    : 'Next-generation cloud-based POS and digital key distribution pipeline designed for progressive convenience stores, electronics outlets, and gaming stores worldwide.';

  const footerPartnership = language === 'ar'
    ? 'تم التصميم بالشراكة مع موزعي Shopify و Stripe. مخصص للتوزيع الآمن بالتجزئة.'
    : language === 'fr'
    ? 'Conçu en partenariat avec les revendeurs Shopify & Stripe. Développé pour la vente sécurisée.'
    : 'Designed in partnership with Shopify & Stripe resellers. Made for secure retail distribution.';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 antialiased font-sans">
      
      {/* 1. Navbar */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenTrial={handleOpenTrial} 
        onOpenDemo={handleOpenDemo} 
      />

      {/* 2. Hero Section */}
      <Hero 
        onOpenTrial={handleOpenTrial} 
        onOpenDemo={handleOpenDemo} 
      />

      {/* 3. Features Grid */}
      <Features />

      {/* 4. Interactive Live POS & Dashboard Preview Section */}
      <InteractiveDashboard />

      {/* 5. Targeted Industries */}
      <TargetAudience />

      {/* 6. Pricing Models */}
      <Pricing 
        onOpenTrial={handleOpenTrial} 
        onOpenDemo={handleOpenDemo} 
      />

      {/* 7. Reseller Success Testimonials */}
      <Testimonials />

      {/* 7.5. Frequently Asked Questions */}
      <FAQ />

      {/* 8. Bottom Final CTA */}
      <FinalCTA 
        onOpenTrial={handleOpenTrial} 
        onOpenDemo={handleOpenDemo} 
      />

      {/* 9. Elegant SaaS Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 pt-16 pb-8 text-start transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            
            {/* Logo block */}
            <div className="col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/10">
                  <Cpu className="h-5 w-5" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                  VoucherFlow
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed max-w-sm">
                {footerDesc}
              </p>
              <div className="flex items-center gap-3 text-slate-400">
                <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Twitter logo"><Twitter className="h-4 w-4" /></a>
                <a href="#" className="hover:text-blue-500 transition-colors" aria-label="GitHub repo"><Github className="h-4 w-4" /></a>
                <a href="#" className="hover:text-blue-500 transition-colors" aria-label="LinkedIn profile"><Linkedin className="h-4 w-4" /></a>
              </div>
            </div>

            {/* Link group 1 */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                {language === 'ar' ? 'المنتج' : language === 'fr' ? 'Produit' : 'Product'}
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                <li><a href="#features" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'كاشير القسائم' : language === 'fr' ? 'Caisse Enregistreuse' : 'Voucher POS Register'}</a></li>
                <li><a href="#demo" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'واجهات ربط الموزعين' : language === 'fr' ? 'APIs Distributeurs' : 'Supplier Router APIs'}</a></li>
                <li><a href="#features" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'إدارة العملاء CRM' : language === 'fr' ? 'Portail Client CRM' : 'Customer CRM System'}</a></li>
                <li><a href="#demo" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'محرك نقاط الولاء' : language === 'fr' ? 'Règles de Fidélité' : 'Loyalty Rules Engine'}</a></li>
                <li><a href="#pricing" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'خيارات الأسعار' : language === 'fr' ? 'Grille des Tarifs' : 'Pricing Options'}</a></li>
              </ul>
            </div>

            {/* Link group 2 */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Solutions</h4>
              <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                <li><a href="#audience" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'متاجر الألعاب' : language === 'fr' ? 'Boutiques de Jeux' : 'Gaming Shops'}</a></li>
                <li><a href="#audience" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'متاجر البقالة' : language === 'fr' ? 'Superettes' : 'Convenience Stores'}</a></li>
                <li><a href="#audience" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'معارض الإلكترونيات' : language === 'fr' ? 'Électronique' : 'Electronics Outlets'}</a></li>
                <li><a href="#audience" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'مواقع بيع البطاقات' : language === 'fr' ? 'Sites de Vouchers' : 'Digital Voucher Sites'}</a></li>
                <li><a href="#audience" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'المشاريع الصغيرة' : language === 'fr' ? 'PME & Boutiques' : 'SME & Boutiques'}</a></li>
              </ul>
            </div>

            {/* Link group 3 */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                {language === 'ar' ? 'الأمان والثقة' : language === 'fr' ? 'Confiance & Sécurité' : 'Trust & Security'}
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                <li className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> <span>{language === 'ar' ? 'أمان معتمد ISO 27001' : 'ISO 27001 SECURE'}</span></li>
                <li className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> <span>{language === 'ar' ? 'معيار PCI-DSS' : 'PCI-DSS Compliant'}</span></li>
                <li className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> <span>{language === 'ar' ? 'حماية قوية SSL' : 'Voucher SSL Shield'}</span></li>
              </ul>
            </div>

            {/* Link group 4 */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                {language === 'ar' ? 'الشركة' : language === 'fr' ? 'Entreprise' : 'Company'}
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                <li><a href="#" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'من نحن' : language === 'fr' ? 'À Propos' : 'About Us'}</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'بوابة الأمان' : language === 'fr' ? 'Portail de Sécurité' : 'Security Portal'}</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'وثائق المطورين' : language === 'fr' ? 'Documentation API' : 'API Documentation'}</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'حالة الخادم' : language === 'fr' ? 'Statut Serveurs' : 'Status Board'}</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">{language === 'ar' ? 'الشروط والخصوصية' : language === 'fr' ? 'Mentions Légales' : 'Legal & Privacy'}</a></li>
              </ul>
            </div>

          </div>

          <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-slate-400">
              © {currentYear} VoucherFlow Technologies Inc. {language === 'ar' ? 'جميع الحقوق محفوظة.' : language === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {footerPartnership}
            </span>
          </div>
        </div>
      </footer>

      {/* 10. Interactive Popup Form Modals */}
      <InteractiveModals 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={modalType} 
      />

      {/* 11. Floating Quick Action Contact Button */}
      <FloatingContactFAB onOpenDemo={handleOpenDemo} />

    </div>
  );
}
