export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: 'digital' | 'pos' | 'crm' | 'supplier' | 'inventory' | 'loyalty' | 'analytics';
  badge?: string;
}

export type DashboardTab = 'pos' | 'analytics' | 'crm' | 'supplier' | 'loyalty';

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  description: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
  color: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  storeName: string;
  avatar: string;
  rating: number;
  growthTag: string;
}

export interface TargetAudienceProfile {
  id: string;
  title: string;
  icon: string;
  description: string;
  painPoint: string;
  solution: string;
  popularProduct: string;
}
