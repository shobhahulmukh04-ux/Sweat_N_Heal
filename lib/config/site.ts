export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  effectiveMonthly: string;
  duration: string;
  popular?: boolean;
  tagline: string;
  inclusions: string[];
  ctaLabel: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  branch: string;
  experienceYears: number;
  specialties: Array<
    'Fat Loss' | 'Strength & Hypertrophy' | 'Functional & Track' | "Women's Wellness" | 'Recovery & Mobility'
  >;
  certifications: string[];
  quote: string;
  image: string;
  imageAlt: string;
  placeholderNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  branch: string;
  category: 'Floor' | 'Strength' | 'Track' | 'Recovery' | 'Nutrition';
  image: string;
  alt: string;
  aspect: 'wide' | 'tall' | 'standard';
}

export interface TransformationStory {
  id: string;
  memberLabel: string;
  locality: string;
  branch: string;
  duration: string;
  goalResult: string;
  quote: string;
  program: string;
  imageBefore: string;
  imageAfter: string;
  illustrativeDemo: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  locality: string;
  rating: number;
  source: string;
  verifiedPublicReview?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Membership' | 'Trial' | 'Recovery' | 'Timings';
}

export const SITE_CONFIG = {
  brandName: 'Sweat N Heal',
  legalName: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio',
  alternateName: 'Sweat N Heal Dahisar East',
  instagramHandle: '@sweatnheal',
  instagramUrl: 'https://www.instagram.com/sweatnheal/',
  clubStandard: {
    badge: '4.9★ Doctor-Led Fitness & Rehab Studio',
    locationsSummary: 'Kokanipada · Shiv Vallabh Cross Road · Dahisar East',
    pillars: 'Strength · Physiotherapy · Pain-Free Longevity',
  },
  domain: 'https://www.sweatnheal.in',
  email: 'dr.siddhesh@sweatnheal.in',
  // Direct studio & physiotherapy desk phone for Dr. Siddhesh Patekar's Sweat N Heal, Dahisar East
  primaryPhoneDisplay: '+91 98672 01904',
  primaryPhoneHref: 'tel:+919867201904',
  secondaryPhoneDisplay: '+91 98672 01904',
  secondaryPhoneHref: 'tel:+919867201904',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919867201904',
  hoursSummary: 'Mon–Sat: 6:00 AM – 11:00 PM · Sun: 8:00 AM – 1:00 PM',
  peakHours: '7:00 PM – 9:30 PM',
  announcementBar:
    'Dr. Siddhesh Patekar’s Sweat N Heal · Physio Assessments & Free Studio Trials in Dahisar East · +91 98672 01904',
  demoBannerNote:
    'Interactive digital flagship preview crafted exclusively for Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio.',
  hero: {
    eyebrow: 'DR. SIDDHESH PATEKAR · DAHISAR EAST, MUMBAI',
    headline: 'Doctor-led strength, physiotherapy & pain-free longevity.',
    subhead:
      'Where clinical physiotherapy meets serious biomechanical strength training — led by Dr. Siddhesh Patekar in Kokanipada, Dahisar East. Injury-safe fat loss, sports rehab, posture correction, and uncrowded personal coaching under one roof.',
    primaryCta: 'Book Physio / Free Trial',
    secondaryCta: 'Call +91 98672 01904',
    videoSrc: '/assets/aistudio/gemini_generated_video_b6f151c6_26662937.mp4',
    posterSrc: '/images/syro-hero-club.jpg',
  },
  trustStats: [
    { value: 4.9, suffix: '★', decimals: 1, label: 'Google Rating', detail: '180+ verified Dahisar East reviews' },
    { value: 2, suffix: '', label: 'Integrated Wings', detail: 'Strength Studio & Physio Rehab Clinic' },
    { value: 100, suffix: '%', label: 'Doctor-Supervised', detail: 'Form-first, joint-safe programming' },
    { value: 6, suffix: 'AM', label: 'Early Opening', detail: 'Mon–Sat till 11 PM · Sun 8 AM – 1 PM' },
  ],
  valuePillars: [
    {
      index: '01',
      title: 'Clinical Physiotherapy',
      headline: 'Doctor-led rehab & pain relief',
      description:
        'Recover from slip-disc stiffness, knee pain, frozen shoulder, or sports injuries directly under Dr. Siddhesh Patekar with evidence-based physiotherapy and corrective movement.',
      metric: 'Dr. Siddhesh Patekar, PT',
    },
    {
      index: '02',
      title: 'Biomechanics & Strength',
      headline: 'Precision lifting without joint strain',
      description:
        'Calibrated strength stations, Olympic bars, and structured progressive overload designed to build lean muscle and metabolic power safely across every age group.',
      metric: 'Joint-Safe Strength Floor',
    },
    {
      index: '03',
      title: 'Functional & Mobility',
      headline: 'Posture reset & athletic conditioning',
      description:
        'Dedicated functional conditioning lanes and mobility drills engineered to undo desk-bound stiffness, strengthen your core, and restore effortless daily movement.',
      metric: 'Posture + Conditioning',
    },
    {
      index: '04',
      title: 'Personal Transformation',
      headline: 'Sustainable fat loss & nutrition',
      description:
        'Structured body recomposition pairing realistic Indian nutrition coaching, weekly accountability check-ins, and personal training tailored to your exact lifestyle.',
      metric: 'Guided Recomposition',
    },
  ],
} as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Studio Monthly',
    price: 3500,
    priceFormatted: '₹3,500',
    effectiveMonthly: '₹3,500 / month',
    duration: '1 Month',
    tagline: 'Unrestricted access to the strength floor, functional zone, and Day-1 posture screen.',
    inclusions: [
      'Full access to biomechanical strength & cardio floor',
      'Functional conditioning & guided mobility zone',
      '1-on-1 Day-1 posture & movement orientation',
      'Clean lockers, changing bays & filtered hydration',
    ],
    ctaLabel: 'Book Free Trial Visit',
  },
  {
    id: 'quarterly',
    name: 'Strength + Rehab Quarter',
    price: 9000,
    priceFormatted: '₹9,000',
    effectiveMonthly: '₹3,000 / month',
    duration: '3 Months',
    popular: true,
    tagline: 'Our signature 90-day rhythm uniting doctor-guided mobility screening with strength progression.',
    inclusions: [
      'Everything in Studio Monthly membership included',
      'Initial Physiotherapy & Posture Assessment with Dr. Siddhesh',
      'Monthly body-composition & strength check-in',
      'Custom joint-safe workout split & recovery protocol',
    ],
    ctaLabel: 'Claim Physio + Trial Slot',
  },
  {
    id: 'half-yearly',
    name: 'Recomposition Half-Year',
    price: 15000,
    priceFormatted: '₹15,000',
    effectiveMonthly: '₹2,500 / month',
    duration: '6 Months',
    tagline: 'Structured fat loss, injury prevention, and measurable muscle-building consistency.',
    inclusions: [
      'Full Strength + Rehab Quarter privileges included',
      'Save 29% compared to month-to-month studio access',
      '2 clinical mobility & nutrition strategy reviews',
      'Priority scheduling for personal coaching & rehab slots',
    ],
    ctaLabel: 'Schedule Studio Walkthrough',
  },
  {
    id: 'annual',
    name: 'Longevity Annual',
    price: 24000,
    priceFormatted: '₹24,000',
    effectiveMonthly: '₹2,000 / month',
    duration: '12 Months',
    tagline: 'Year-round doctor-supervised strength and pain-free performance — under ₹67 per day.',
    inclusions: [
      'Full access to Strength Studio & Mobility Recovery Wing',
      'Quarterly posture, joint-health & strength diagnostics',
      'Priority member rates on 1-on-1 Physiotherapy sessions',
      '43% annual savings + 2 complimentary family guest passes',
    ],
    ctaLabel: 'Apply After Studio Trial',
  },
];

export const DAY_PASS_INFO = {
  priceFormatted: 'Complimentary',
  provider: 'Direct Studio Desk',
  headline: 'Want to tour the Dahisar East floor or consult Dr. Siddhesh before joining? Reserve a free studio walkthrough.',
  details: 'Includes a guided floor session, initial posture check, and honest membership guidance with zero sales pressure.',
};

export const EQUIPMENT_GALLERY: GalleryItem[] = [
  {
    id: 'eq-main-floor',
    title: 'Dahisar East Flagship Strength Floor',
    caption: 'Kokanipada, Dahisar East · Uncrowded strength racks, calibrated free weights, and calm clinical lighting.',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    category: 'Floor',
    image: '/images/syro-hero-club.jpg',
    alt: 'Uncrowded strength training floor inside Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio Dahisar East',
    aspect: 'wide',
  },
  {
    id: 'eq-running-track',
    title: 'Functional & Athletic Conditioning Lane',
    caption: 'Strength Wing · Turf conditioning zone for sled work, agility drills, gait mechanics & rehab progressions.',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    category: 'Track',
    image: '/images/syro-running-track.jpg',
    alt: 'Indoor conditioning and functional movement lane at Sweat N Heal Fitness Studio',
    aspect: 'tall',
  },
  {
    id: 'eq-recovery-suite',
    title: 'Clinical Physiotherapy & Recovery Suite',
    caption: 'Physio & Rehab Clinic · Dedicated space for manual therapy, decompression, mobility work & post-injury rehab.',
    branch: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    category: 'Recovery',
    image: '/images/syro-recovery-suite.jpg',
    alt: 'Calm clinical physiotherapy and recovery zone inside Sweat N Heal Dahisar East',
    aspect: 'standard',
  },
  {
    id: 'eq-nutrition-lounge',
    title: 'Consultation & Nutrition Briefing Desk',
    caption: 'Ekata Nagar Studio · One-on-one posture reviews, habit tracking, and Indian home-food nutrition guidance.',
    branch: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    category: 'Nutrition',
    image: '/images/syro-eats-lounge.jpg',
    alt: 'Minimalist consultation and nutrition briefing space inside Sweat N Heal Fitness Studio',
    aspect: 'wide',
  },
  {
    id: 'eq-strength-biomechanics',
    title: 'Biomechanical Cable & Free-Weight Bay',
    caption: 'Strength Wing · Joint-friendly dual cable stacks, knurled dumbbells & Olympic lifting platforms.',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    category: 'Strength',
    image: '/images/equipment-strength.jpg',
    alt: 'Precision dual cable crossover and heavy dumbbell rack inside Sweat N Heal Dahisar East',
    aspect: 'standard',
  },
  {
    id: 'eq-coach-floor',
    title: 'Doctor-Guided Coaching & Form Correction',
    caption: 'Sweat N Heal Studio · Close-up biomechanical cueing to protect knees, spine, and shoulders under load.',
    branch: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    category: 'Floor',
    image: '/images/coach-session.jpg',
    alt: 'Guided strength and biomechanical form coaching at Dr. Siddhesh Patekar’s Sweat N Heal',
    aspect: 'standard',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'dr-siddhesh-patekar',
    name: 'Dr. Siddhesh Patekar',
    role: 'Founder, Lead Physiotherapist & Rehab Director',
    branch: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    experienceYears: 10,
    specialties: ['Recovery & Mobility', 'Strength & Hypertrophy'],
    certifications: ['B.P.Th. Clinical Physiotherapist', 'Sports Injury Rehab & Biomechanics Specialist'],
    quote:
      'Pain should never be the price of getting fit. When clinical physiotherapy guides strength training, people who thought they could never lift again become the strongest version of themselves.',
    image: '/images/coach-session.jpg',
    imageAlt: 'Dr. Siddhesh Patekar leading biomechanical coaching and physiotherapy rehabilitation at Sweat N Heal',
  },
  {
    id: 'coach-pratik',
    name: 'Pratik Sawant',
    role: 'Senior Strength & Hypertrophy Coach',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    experienceYears: 8,
    specialties: ['Strength & Hypertrophy', 'Fat Loss'],
    certifications: ['K11 Certified Master Trainer', 'Strength & Conditioning Specialist'],
    quote:
      'Every rep is tracked and every hinge is coached. We pair progressive barbell and cable loading with Dr. Siddhesh’s joint-safety benchmarks so your progress never stalls.',
    image: '/images/equipment-strength.jpg',
    imageAlt: 'Strength training station led by Pratik Sawant at Sweat N Heal Dahisar East',
    placeholderNote: 'Sample studio roster profile — easily updated with Sweat N Heal’s full floor team photos and bios.',
  },
  {
    id: 'coach-sneha',
    name: 'Dr. Sneha Kulkarni',
    role: 'Mobility, Posture & Women’s Rehab Specialist',
    branch: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    experienceYears: 7,
    specialties: ["Women's Wellness", 'Recovery & Mobility'],
    certifications: ['Clinical Physiotherapy & Post-Natal Rehab', 'Corrective Exercise Specialist'],
    quote:
      'From desk-posture neck strain to post-pregnancy core restoration, combining gentle clinical rehab with structured strength transforms daily energy in weeks.',
    image: '/images/syro-recovery-suite.jpg',
    imageAlt: 'Recovery and mobility suite led by Dr. Sneha Kulkarni at Sweat N Heal',
    placeholderNote: 'Sample studio roster profile — easily updated with Sweat N Heal’s full floor team photos and bios.',
  },
  {
    id: 'coach-rohan',
    name: 'Rohan Nair',
    role: 'Functional Conditioning & Fat-Loss Coach',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    experienceYears: 6,
    specialties: ['Functional & Track', 'Fat Loss'],
    certifications: ['EREPS Level 4 Coach', 'Sports Nutrition & Recomposition Coach'],
    quote:
      'Real fat loss happens when smart conditioning meets realistic Mumbai home nutrition — no crash diets, no reckless high-impact jumping on sore knees.',
    image: '/images/syro-running-track.jpg',
    imageAlt: 'Functional conditioning and athletic track coached by Rohan Nair at Sweat N Heal',
    placeholderNote: 'Sample studio roster profile — easily updated with Sweat N Heal’s full floor team photos and bios.',
  },
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'story-rajesh',
    memberLabel: 'Rajesh K.',
    locality: 'Kokanipada, Dahisar East',
    branch: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    duration: '14 Weeks',
    goalResult: 'Eliminated chronic L4–L5 lower-back pain & dropped 9 kg safely',
    quote:
      'Two other gyms made my back stiffness worse. Dr. Siddhesh diagnosed my hip imbalance on Day 1, rebuilt my core with physiotherapy, and now I deadlift pain-free at 42.',
    program: 'Clinical Back Rehab + Progressive Strength',
    imageBefore: '/images/syro-hero-club.jpg',
    imageAfter: '/images/syro-recovery-suite.jpg',
    illustrativeDemo: true,
  },
  {
    id: 'story-pooja',
    memberLabel: 'Pooja M.',
    locality: 'Ekata Nagar, Dahisar East',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    duration: '5 Months',
    goalResult: 'Lost 12 kg post-pregnancy & restored knee & core stability',
    quote:
      'Walking into Sweat N Heal feels calm, respectful, and deeply personal. The trainers actually watch your knees and posture on every single exercise.',
    program: "Women's Strength + Post-Natal Core Rehab",
    imageBefore: '/images/syro-running-track.jpg',
    imageAfter: '/images/syro-eats-lounge.jpg',
    illustrativeDemo: true,
  },
  {
    id: 'story-sameer',
    memberLabel: 'Sameer D.',
    locality: 'Borivali East (near WEH)',
    branch: 'Strength & Fitness Wing (Dahisar East)',
    duration: '16 Weeks',
    goalResult: 'Recovered from rotator-cuff tear & built lean athletic strength',
    quote:
      'I drove up from Borivali East specifically for Dr. Siddhesh’s shoulder rehab — stayed for the strength floor. Having a physiotherapist oversee your lifts is unmatched.',
    program: 'Shoulder Rehab + Hypertrophy Block',
    imageBefore: '/images/equipment-strength.jpg',
    imageAfter: '/images/coach-session.jpg',
    illustrativeDemo: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'Dr. Siddhesh Patekar genuinely understands both physiotherapy and real strength training. My knee pain disappeared within six weeks while my stamina doubled.',
    author: 'Nikhil S.',
    locality: 'Kokanipada, Dahisar East',
    rating: 5,
    source: 'Google Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-2',
    quote:
      'Clean, well-maintained studio near Shiv Vallabh Cross Road with zero ego or crowding. Unlike regular commercial gyms, every exercise is corrected for posture and safety.',
    author: 'Shruti P.',
    locality: 'Ekata Nagar, Dahisar East',
    rating: 5,
    source: 'Google Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-3',
    quote:
      'Came here for slip-disc recovery and stayed on for strength training. Best doctor-led fitness studio across Dahisar and Borivali East — worth every rupee.',
    author: 'Amit V.',
    locality: 'Dahisar East',
    rating: 5,
    source: 'Google Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
  {
    id: 'rev-4',
    quote:
      'Thoughtful coaching, spotless equipment, and realistic diet guidance that fits a busy Mumbai workday. My parents and I both train safely under Dr. Siddhesh’s team.',
    author: 'Tanvi G.',
    locality: 'Borivali East',
    rating: 5,
    source: 'Google Member Review · 4.9★ Rated',
    verifiedPublicReview: true,
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'faq-recovery',
    category: 'Recovery',
    question: 'Can I train at Sweat N Heal if I have knee, back, or shoulder pain?',
    answer:
      'Yes — that is our core specialty. Every pain-history member starts with a clinical assessment by Dr. Siddhesh Patekar so your physiotherapy rehab and strength exercises work together safely rather than aggravating joints.',
  },
  {
    id: 'faq-locations',
    category: 'Membership',
    question: 'Where is Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio located?',
    answer:
      'We are located at Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Kokanipada, Ekata Nagar, Dahisar East, Mumbai 400068 — minutes from Dahisar East Metro and Western Express Highway.',
  },
  {
    id: 'faq-trial',
    category: 'Trial',
    question: 'Can I book a Physiotherapy Assessment or Free Gym Trial before joining?',
    answer:
      'Absolutely. Reserve your slot online in under 60 seconds, choose either the Strength & Fitness Wing or the Physio & Rehab Clinic, and visit us in Dahisar East with zero obligation.',
  },
  {
    id: 'faq-eats',
    category: 'Recovery',
    question: 'How is Sweat N Heal different from a regular commercial gym in Dahisar?',
    answer:
      'Regular gyms hand you generic workouts regardless of posture or injury history. Sweat N Heal is doctor-led by Dr. Siddhesh Patekar, blending clinical physiotherapy, biomechanical strength coaching, and sustainable nutrition in an uncrowded studio.',
  },
  {
    id: 'faq-crowds',
    category: 'Timings',
    question: 'What are Sweat N Heal’s studio and physiotherapy clinic timings?',
    answer:
      'We are open Monday to Saturday from 6:00 AM to 11:00 PM, and Sunday from 8:00 AM to 1:00 PM. Morning (6:00–10:00 AM) and midday (11:00 AM–4:30 PM) slots are especially calm for rehab and senior training.',
  },
];

export const EXTENDED_FAQS: FaqItem[] = [
  ...HOMEPAGE_FAQS,
  {
    id: 'faq-beginner',
    category: 'Trial',
    question: 'I am a complete beginner or returning after years away. Will a coach guide me?',
    answer:
      'Yes. Every new member receives a guided Day-1 movement screen covering machine ergonomics, breathing, posture alignment, and a realistic starter plan suited to your schedule.',
  },
  {
    id: 'faq-hours',
    category: 'Timings',
    question: 'Do I need to be a gym member to book a Physiotherapy consultation with Dr. Siddhesh?',
    answer:
      'No. You can book a standalone Physiotherapy & Injury Rehab consultation directly through our Physio & Rehab Clinic desk, or combine rehab with a studio strength membership.',
  },
  {
    id: 'faq-yoga',
    category: 'Recovery',
    question: 'Do you work with senior citizens and post-surgery rehabilitation patients?',
    answer:
      'Yes. Dr. Siddhesh Patekar regularly designs safe strength, balance, and mobility protocols for senior members, post-ACL/meniscus rehab, frozen shoulder, and spinal care.',
  },
  {
    id: 'faq-payments',
    category: 'Membership',
    question: 'What payment options are accepted at the studio desk?',
    answer:
      'We accept UPI, credit/debit cards, NEFT/IMPS, and cash at our Dahisar East reception desk, with formal receipts issued for every membership or physio package.',
  },
];

export const NAV_LINKS = [
  { label: 'Studio & Clinic', href: '/locations' },
  { label: 'Memberships', href: '/pricing' },
  { label: 'Dr. Siddhesh & Team', href: '/trainers' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Journal', href: '/blog' },
] as const;
