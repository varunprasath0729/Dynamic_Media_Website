import restaurantPoster from '../assets/portfolio-restaurant.jpg'
import salonPoster from '../assets/portfolio-salon.jpg'
import retailPoster from '../assets/portfolio-retail.jpg'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const heroHighlights = [
  'Affordable Pricing',
  'Creative Content',
  'Personalized Support',
  'Local Business Focus',
]

export const targetCustomers = [
  'Restaurants & Cafés',
  'Beauty Salons & Spas',
  'Hospitals & Clinics',
  'Clothing & Retail Shops',
  'Small Businesses',
  'Local Service Providers',
  'Startups & Entrepreneurs',
  'Educational Institutions',
]

export const primaryServices = [
  {
    id: 'instagram-management',
    number: '01',
    title: 'Instagram Management',
    price: 'Starting at ₹3,000/month',
    billingNote: 'Monthly package',
    description:
      'Help businesses maintain a professional and consistent Instagram presence.',
    serviceOption: 'Instagram Management',
    tone: 'yellow',
    badge: 'Most Popular',
    features: [
      '12 professionally designed posts per month',
      'Creative promotional posters',
      'Engaging captions',
      'Relevant hashtag research',
      'Monthly content planning',
      'Festival and special occasion posts within the monthly allowance',
      'Basic Instagram profile optimization',
      'Monthly performance summary',
    ],
    disclaimer: null,
  },
  {
    id: 'google-business-setup',
    number: '02',
    title: 'Google Business Profile Setup',
    price: 'Starting at ₹1,000 – One-Time Payment',
    billingNote: 'One-time setup',
    description:
      'Help customers discover local businesses through Google Search and Google Maps.',
    serviceOption: 'Google Business Profile Setup',
    tone: 'white',
    badge: 'Local Discovery',
    features: [
      'Google Business Profile creation assistance',
      'Business information setup',
      'Business category selection',
      'Business description optimization',
      'Location and contact information setup',
      'Business hours configuration',
      'Photo upload assistance',
      'Google verification guidance',
    ],
    disclaimer:
      'Please note: Google approval, search ranking and customer growth are not guaranteed.',
  },
]

export const additionalServices = [
  {
    title: 'Social media poster designing',
    icon: 'image',
  },
  {
    title: 'Logo and brand identity design',
    icon: 'pen',
  },
  {
    title: 'Festival poster designing',
    icon: 'sparkles',
  },
  {
    title: 'Promotional campaign designing',
    icon: 'megaphone',
  },
  {
    title: 'Instagram Reel editing',
    icon: 'film',
  },
  {
    title: 'Business promotional content',
    icon: 'layout',
  },
]

export const whyChooseFeatures = [
  {
    title: 'Affordable Solutions',
    description: 'Digital marketing services designed for small business budgets.',
    icon: 'wallet',
    accent: 'yellow',
  },
  {
    title: 'Creative Designs',
    description: 'Professional and attractive content that reflects your business identity.',
    icon: 'palette',
    accent: 'periwinkle',
  },
  {
    title: 'Personalized Approach',
    description: 'Marketing plans based on your business needs.',
    icon: 'compass',
    accent: 'beige',
  },
  {
    title: 'Direct Communication',
    description: 'Communicate directly with the person managing your marketing.',
    icon: 'message',
    accent: 'periwinkle',
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear service packages without hidden charges.',
    icon: 'shield',
    accent: 'yellow',
  },
  {
    title: 'Consistent Online Presence',
    description: 'Maintain an active and professional digital presence.',
    icon: 'calendar',
    accent: 'beige',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Free Business Check-up',
    description:
      'Understand your business, existing social media profiles and online presence.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Create a Plan',
    description:
      'Prepare a suitable content and digital marketing plan based on your requirements.',
    icon: 'clipboard',
  },
  {
    number: '03',
    title: 'Design and Execute',
    description:
      'Create professional content, obtain your approval and manage the agreed marketing activities.',
    icon: 'sparkles',
  },
  {
    number: '04',
    title: 'Review and Report',
    description:
      'Review available performance metrics and share suggestions for improvement.',
    icon: 'chart',
  },
]

export const portfolioItems = [
  {
    id: 'restaurant-food-promotion',
    title: 'Restaurant Food Promotion – Sample Design',
    category: 'Food & Hospitality',
    label: 'Concept Design / Sample Work',
    shortDescription:
      'Warm, appetite-forward social media poster concept crafted to highlight daily specials and seasonal café offerings.',
    details:
      'Designed as a sample Instagram promotional post using bold visual hierarchy, balanced negative space, and crisp framing so local restaurants and cafés stand out in busy mobile feeds.',
    format: 'Instagram Feed Post (1:1)',
    image: restaurantPoster,
    alt: 'Concept sample social media poster for a restaurant food promotion featuring fresh culinary styling and bold graphic framing',
    accentBg: '#FFD43B',
  },
  {
    id: 'salon-beauty-promotion',
    title: 'Salon and Beauty Promotion – Sample Design',
    category: 'Beauty & Wellness',
    label: 'Concept Design / Sample Work',
    shortDescription:
      'Clean editorial skincare and spa promotional concept built to convey trust, elegance, and effortless booking clarity.',
    details:
      'Created as a sample promotional design demonstrating how salons and spas can present treatments and seasonal glow-up offers with calm studio composition and consistent brand colors.',
    format: 'Instagram Feed Post (1:1)',
    image: salonPoster,
    alt: 'Concept sample social media poster for a beauty salon and spa promotion featuring skincare bottles and minimal graphic accents',
    accentBg: '#E2E8F0',
  },
  {
    id: 'retail-festival-offer',
    title: 'Retail Shop Festival Offer – Sample Design',
    category: 'Retail & Boutique',
    label: 'Concept Design / Sample Work',
    shortDescription:
      'Vibrant festive campaign concept pairing contemporary boutique styling with celebratory geometric motifs for seasonal launches.',
    details:
      'Built as a sample festive offer design showing how clothing shops and local retailers can promote festival collections with cohesive color blocking and eye-catching social visuals.',
    format: 'Instagram Feed Post (1:1)',
    image: retailPoster,
    alt: 'Concept sample social media poster for a retail boutique festival offer featuring folded Indian fabrics and festive geometric motifs',
    accentBg: '#112D4E',
  },
]

export const pricingPlans = [
  {
    id: 'pricing-instagram',
    name: 'Instagram Starter',
    price: '₹3,000',
    unit: '/month',
    tagline: 'Consistent creative presence on Instagram.',
    serviceOption: 'Instagram Management',
    featured: true,
    badge: 'Recommended',
    ctaLabel: 'Enquire Now',
    features: [
      '12 social media posts',
      'Captions and hashtags',
      'Monthly content planning',
      'Basic performance summary',
    ],
  },
  {
    id: 'pricing-gbp',
    name: 'Google Business Setup',
    price: '₹1,000',
    unit: '/one-time',
    tagline: 'Get set up for Google Search & Maps discovery.',
    serviceOption: 'Google Business Profile Setup',
    featured: false,
    badge: 'One-Time',
    ctaLabel: 'Enquire Now',
    features: [
      'Business profile setup assistance',
      'Business information optimization',
      'Google Maps listing assistance',
      'Verification guidance',
    ],
  },
  {
    id: 'pricing-custom',
    name: 'Custom Marketing Package',
    price: 'Contact for Pricing',
    unit: '',
    tagline: 'Tailored around your exact business goals.',
    serviceOption: 'Custom Marketing Package',
    featured: false,
    badge: 'Flexible',
    ctaLabel: 'Request a Quote',
    features: [
      'Flexible service selection',
      'Custom content requirements',
      'Business-specific marketing plan',
      'Personalized pricing',
    ],
  },
]

export const faqItems = [
  {
    question: 'Do I need an existing Instagram account?',
    answer: 'No. I can assist you in setting up a business account.',
  },
  {
    question: 'Is there a long-term contract?',
    answer: 'The Instagram starter package is offered on a monthly basis.',
  },
  {
    question: 'Are paid advertisements included?',
    answer: 'No. Advertising budgets and paid campaign management are separate.',
  },
  {
    question: 'Can I approve the designs before publishing?',
    answer: 'Yes. Content can be shared for approval before publishing.',
  },
  {
    question: 'Can you guarantee followers or sales?',
    answer:
      'No. Results depend on several factors, including audience, content, competition and business conditions.',
  },
  {
    question: 'Do you work with businesses outside Chennai?',
    answer: 'Online services can also be provided remotely.',
  },
]

export const serviceDropdownOptions = [
  'Instagram Management',
  'Google Business Profile Setup',
  'Poster Designing',
  'Custom Marketing Package',
  'Other',
]

export const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: 2026',
    sections: [
      {
        heading: 'Information You Share',
        body: 'When you fill out the enquiry form on this website, your details (name, business name, category, phone number, email address, service preference, estimated budget, and message) are only formatted into a WhatsApp enquiry message on your own device.',
      },
      {
        heading: 'No Automatic Data Storage',
        body: 'This static website does not run hidden tracking cookies or store your enquiry form entries on an external database. You choose whether to send the prepared message directly via WhatsApp.',
      },
      {
        heading: 'Third-Party Links',
        body: 'Links to external services such as WhatsApp and Instagram are governed by those platforms’ respective privacy policies.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    updated: 'Last updated: 2026',
    sections: [
      {
        heading: 'Scope of Services',
        body: 'All digital marketing deliverables, timelines, and pricing are confirmed individually before work begins. Monthly packages such as Instagram Management operate on a month-to-month basis.',
      },
      {
        heading: 'No Guaranteed Outcomes',
        body: 'Dynamic Media provides creative design, profile setup assistance, and content planning in good faith. Google verification approval, search ranking positions, follower growth, reach, and sales cannot be guaranteed.',
      },
      {
        heading: 'Additional Costs',
        body: 'Paid advertising budgets, professional photography, video shoots, printing, and extra content beyond the agreed monthly allowance are charged separately when required.',
      },
    ],
  },
}
