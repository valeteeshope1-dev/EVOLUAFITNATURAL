export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BonusItem {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  coverImage?: string;
  badgeText?: string;
  category?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  age: number;
  weightLost: string;
  beforeImage: string;
  afterImage: string;
  body: string;
  imageUrl?: string;
}

export interface FacebookComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  time: string;
  replies?: FacebookComment[];
}

export interface CaktoConfig {
  mode: 'hosted' | 'transparent';
  clientId: string;
  clientSecret: string;
  pixKey?: string;
  productId?: string;
  offerId?: string;
  checkoutUrl?: string;
}

export interface LandingPageContent {
  notificationText: string;
  showNotification: boolean;
  headlineHighlight: string;
  headlineMain: string;
  subheadline: string;
  
  vslTitle: string;
  vslViews: string;
  vslDuration: string;
  vslSimulatedProgress: number; // minutes
  showCtaImmediately: boolean;
  ctaDelaySeconds: number;
  
  productName: string;
  productShortDesc: string;
  
  phase1Title: string;
  phase1Desc: string;
  phase2Title: string;
  phase2Desc: string;
  phase3Title: string;
  phase3Desc: string;

  deliverablesTitle: string;
  deliverables: {
    id: string;
    title: string;
    desc: string;
    icon: string;
  }[];

  priceOriginal: number;
  priceDiscounted: number;
  checkoutUrl: string;
  whatsappUrl: string;
  installmentsMax: number;
  
  guaranteeDays: number;
  guaranteeText: string;
  
  bonuses: BonusItem[];
  testimonials: TestimonialItem[];
  facebookComments: FacebookComment[];
  faqs: FAQItem[];

  primaryColor: 'emerald' | 'purple' | 'rose' | 'crimson' | 'indigo' | 'amber';
  resultsCarouselImages?: string[];
  caktoConfig?: CaktoConfig;
}
