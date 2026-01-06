import { Clock, MessageCircle, Users, ShoppingBag, Building } from 'lucide-react';

export const services = [
  {
    id: 'skin-analysis',
    title: 'Skin Analysis + Consultation',
    subtitle: 'One-Time Deep Dive',
    price: 'Rp 350.000',
    duration: '60 menit (online via Zoom)',
    icon: 'Search',
    badge: null,
    features: [
      'Comprehensive skin analysis questionnaire',
      'Photo-based skin assessment',
      '60-minute consultation call',
      'Written summary & recommendations',
      'Morning & evening routine plan',
      'Product recommendations (3 budget options)',
      'Ingredient cheat sheet for your skin type'
    ],
    bestFor: 'First-time clients yang mau tahu kondisi kulit dan dapat routine starter',
    popular: false
  },
  {
    id: 'transformation',
    title: 'Transformation Package',
    subtitle: '3 Months Journey',
    price: 'Rp 1.200.000',
    duration: '3 bulan support',
    icon: 'Sparkles',
    badge: 'BEST VALUE',
    features: [
      'Everything in Basic Consultation',
      'Monthly check-in calls (3x)',
      'Progress photo review',
      'Routine adjustment as needed',
      'WhatsApp support for questions',
      'Ingredient do\'s & don\'ts list',
      'Skincare shopping companion (1x)'
    ],
    bestFor: 'Klien yang mau hasil maksimal dengan guidance berkelanjutan',
    popular: true
  },
  {
    id: 'quick-consult',
    title: 'Quick Consult',
    subtitle: 'Focused Session',
    price: 'Rp 150.000',
    duration: '30 menit',
    icon: 'Zap',
    badge: null,
    features: [
      'Focused on 1-2 specific concerns',
      'Product review/recommendation',
      'Quick routine check'
    ],
    bestFor: 'Existing clients atau yang punya pertanyaan spesifik',
    popular: false
  },
  {
    id: 'shopping-companion',
    title: 'Skincare Shopping Companion',
    subtitle: 'In-Person Experience',
    price: 'Rp 500.000',
    duration: '2 jam (offline)',
    icon: 'ShoppingBag',
    badge: null,
    features: [
      'In-person consultation di mall/store',
      'Help navigate & pick products',
      'Read ingredients together',
      'Budget management'
    ],
    bestFor: 'Yang mau hands-on help saat belanja skincare',
    popular: false
  },
  {
    id: 'corporate-workshop',
    title: 'Corporate Workshop',
    subtitle: 'Team Learning',
    price: 'Custom',
    duration: '1-2 jam',
    icon: 'Building',
    badge: null,
    features: [
      'Skincare basics workshop',
      'Office-friendly routine tips',
      'Q&A session',
      'Customizable topics'
    ],
    bestFor: 'Perusahaan, komunitas, gathering',
    popular: false
  }
];

export const serviceCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'consultation', label: 'Konsultasi' },
  { id: 'package', label: 'Paket' },
  { id: 'workshop', label: 'Workshop' }
];
