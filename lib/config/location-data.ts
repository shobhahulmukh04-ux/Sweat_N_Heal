export interface BranchLocation {
  slug: 'dahisar-east-strength-studio' | 'dahisar-east-physio-rehab';
  shortName: string;
  chipLabel: string;
  branchSelectValue:
    | 'Strength & Fitness Wing (Dahisar East)'
    | 'Physio & Rehab Clinic (Dr. Siddhesh)';
  h1: string;
  metaTitle: string;
  metaDescription: string;
  area: string;
  address: string;
  landmark: string;
  postalCode: string;
  phoneDisplay: string;
  phoneHref: string;
  hoursWeekday: string;
  hoursSunday: string;
  weekdayOpens: string;
  weekdayCloses: string;
  sundayOpens: string;
  sundayCloses: string;
  peakHours: string;
  rating: string;
  reviewCountLabel: string;
  geo: { lat: number; lng: number };
  mapsQuery: string;
  sameAs: string[];
  heroImage: string;
  heroAlt: string;
  aboutHeading: string;
  aboutNarrative: string[];
  highlights: string[];
  gallery: Array<{ src: string; alt: string; caption: string }>;
  trainerSpotlight: {
    name: string;
    role: string;
    experience: string;
    quote: string;
    image: string;
  };
  localTestimonial: {
    quote: string;
    author: string;
    locality: string;
    source: string;
  };
  howToReach: {
    metro: string;
    roadAndAuto: string;
    parking: string;
  };
  isPrimary?: boolean;
}

/**
 * Single source of truth for Dr. Siddhesh Patekar's Sweat N Heal Fitness Studio
 * integrated wings in Dahisar East, Mumbai.
 */
export const LOCATIONS: BranchLocation[] = [
  {
    slug: 'dahisar-east-strength-studio',
    shortName: 'Strength & Fitness Wing',
    chipLabel: 'Strength Studio',
    branchSelectValue: 'Strength & Fitness Wing (Dahisar East)',
    h1: 'Doctor-Led Fitness & Strength Studio in Dahisar East — Sweat N Heal',
    metaTitle: 'Strength & Fitness Studio in Dahisar East',
    metaDescription:
      'Train at Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio in Kokanipada, Ekata Nagar, Dahisar East. Biomechanical strength floor, fat loss & joint-safe personal coaching.',
    area: 'Dahisar East · Kokanipada',
    address:
      'Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Kokanipada, Ekata Nagar, Dahisar East, Mumbai, Maharashtra 400068',
    landmark: 'Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Kokanipada, Ekata Nagar',
    postalCode: '400068',
    phoneDisplay: '+91 98672 01904',
    phoneHref: 'tel:+919867201904',
    hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
    hoursSunday: 'Sun: 8:00 AM – 1:00 PM',
    weekdayOpens: '06:00',
    weekdayCloses: '23:00',
    sundayOpens: '08:00',
    sundayCloses: '13:00',
    peakHours: '7:00 PM – 9:30 PM',
    rating: '4.9★',
    reviewCountLabel: '180+ verified Google reviews in Dahisar East',
    geo: { lat: 19.2575, lng: 72.8648 },
    mapsQuery:
      'Dr Siddhesh Patekar Sweat N Heal Fitness Studio Wing D G Wing Shiv Vallabh Cross Road Kokanipada Ekata Nagar Dahisar East Mumbai 400068',
    sameAs: ['https://www.instagram.com/sweatnheal/'],
    heroImage: '/images/syro-hero-club.jpg',
    heroAlt:
      'Architectural training floor inside Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio in Dahisar East',
    aboutHeading: 'An uncrowded, doctor-supervised strength sanctuary in Dahisar East',
    aboutNarrative: [
      'Located off Shiv Vallabh Cross Road near Shree Suryodaya Building in Kokanipada, Ekata Nagar, the Sweat N Heal Strength & Fitness Wing was built for Dahisar and Borivali residents who want serious results without risking joint injuries or dealing with overcrowded commercial gyms.',
      'Every training plan integrates clinical biomechanics from Dr. Siddhesh Patekar’s physiotherapy practice — pairing calibrated free weights, dual cable stations, functional conditioning, and personalized nutrition guidance so beginners, working professionals, and athletes build strength that lasts decades.',
    ],
    highlights: [
      'Doctor-supervised strength floor designed around joint-safe biomechanics',
      'Calibrated Olympic barbells, knurled dumbbells & precision cable systems',
      'Functional conditioning & gait mobility lane for athletic fat loss',
      'Day-1 posture and movement screening before you touch heavy weights',
      'Clean, well-ventilated, uncrowded layout with attentive floor coaches',
      'Direct seamless access to Dr. Siddhesh Patekar’s Physiotherapy Wing on site',
    ],
    gallery: [
      {
        src: '/images/syro-hero-club.jpg',
        alt: 'Main strength training floor at Sweat N Heal Fitness Studio Dahisar East',
        caption: 'Kokanipada Flagship — uncrowded, clinical-grade strength floor',
      },
      {
        src: '/images/equipment-strength.jpg',
        alt: 'Precision cable stacks and free weights at Sweat N Heal Dahisar East',
        caption: 'Biomechanical strength & free-weight bay',
      },
      {
        src: '/images/syro-running-track.jpg',
        alt: 'Functional conditioning and athletic movement lane at Sweat N Heal',
        caption: 'Functional conditioning & core stability lane',
      },
      {
        src: '/images/coach-session.jpg',
        alt: '1-on-1 personal training and form correction at Sweat N Heal',
        caption: 'Attentive 1-on-1 form coaching & movement calibration',
      },
    ],
    trainerSpotlight: {
      name: 'Pratik Sawant',
      role: 'Senior Strength & Hypertrophy Coach · Dahisar East',
      experience: '8 years coaching · K11 Certified',
      quote:
        'Whether your goal is sustainable fat loss or building your strongest physique safely, our floor combines disciplined progression with Dr. Siddhesh’s biomechanical standards.',
      image: '/images/equipment-strength.jpg',
    },
    localTestimonial: {
      quote:
        'Clean, calm studio near Shiv Vallabh Cross Road with zero ego or crowding. Unlike regular commercial gyms, every exercise is watched for posture and joint safety.',
      author: 'Shruti P.',
      locality: 'Ekata Nagar, Dahisar East',
      source: 'Verified Google Review · 4.9★',
    },
    howToReach: {
      metro: '5 minutes from Ovaripada Metro Station and 6 minutes from Rashtriya Udyan Metro (Line 7).',
      roadAndAuto:
        'Located at Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Kokanipada — quick 3-minute turn off Western Express Highway.',
      parking:
        'Convenient neighbourhood two-wheeler and street parking right outside Shiv Vallabh Cross Road for Dahisar East and Borivali East members.',
    },
    isPrimary: true,
  },
  {
    slug: 'dahisar-east-physio-rehab',
    shortName: 'Physio & Rehab Clinic',
    chipLabel: 'Physio Clinic',
    branchSelectValue: 'Physio & Rehab Clinic (Dr. Siddhesh)',
    h1: 'Physiotherapy & Sports Rehab Clinic in Dahisar East — Dr. Siddhesh Patekar',
    metaTitle: 'Physiotherapy & Sports Rehab in Dahisar East',
    metaDescription:
      'Consult Dr. Siddhesh Patekar at Sweat N Heal Physio & Rehab Clinic, Dahisar East. Evidence-based back, knee & shoulder pain relief, sports injury rehab & posture correction.',
    area: 'Dahisar East · Clinical Rehab',
    address:
      'Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Kokanipada, Ekata Nagar, Dahisar East, Mumbai, Maharashtra 400068',
    landmark: 'Inside Sweat N Heal Studio, Shiv Vallabh Cross Road, Kokanipada, Dahisar East',
    postalCode: '400068',
    phoneDisplay: '+91 98672 01904',
    phoneHref: 'tel:+919867201904',
    hoursWeekday: 'Mon–Sat: 6:00 AM – 11:00 PM',
    hoursSunday: 'Sun: 8:00 AM – 1:00 PM',
    weekdayOpens: '06:00',
    weekdayCloses: '23:00',
    sundayOpens: '08:00',
    sundayCloses: '13:00',
    peakHours: '10:00 AM – 1:00 PM & 6:00 PM – 9:00 PM',
    rating: '4.9★',
    reviewCountLabel: 'Trusted clinical physiotherapy in Dahisar & Borivali',
    geo: { lat: 19.2575, lng: 72.8648 },
    mapsQuery:
      'Dr Siddhesh Patekar Sweat N Heal Fitness Studio Wing D G Wing Shiv Vallabh Cross Road Kokanipada Ekata Nagar Dahisar East Mumbai 400068',
    sameAs: ['https://www.instagram.com/sweatnheal/'],
    heroImage: '/images/syro-recovery-suite.jpg',
    heroAlt:
      'Clinical physiotherapy, mobility and sports rehabilitation wing led by Dr. Siddhesh Patekar in Dahisar East',
    aboutHeading: 'Bridge the gap between pain relief and full athletic strength',
    aboutNarrative: [
      'Most physiotherapy clinics stop at temporary heat packs and electrical machines, leaving patients vulnerable the moment they return to normal life or exercise. Led directly by Dr. Siddhesh Patekar, our Physio & Rehab Clinic diagnoses the root mechanical cause of pain and guides you smoothly from hands-on clinical therapy back to resilient movement.',
      'Whether you are dealing with slip-disc stiffness, runner’s knee, frozen shoulder, ACL/post-surgical recovery, or chronic desk-posture headaches, your recovery happens right beside our calibrated strength floor — making the transition from rehab to real strength seamless.',
    ],
    highlights: [
      '1-on-1 clinical orthopedic & movement assessment with Dr. Siddhesh Patekar',
      'Targeted protocols for lower-back pain, slip disc, sciatica & neck strain',
      'Knee osteoarthritis, ACL/meniscus & rotator-cuff sports injury rehabilitation',
      'Post-pregnancy core restoration & senior balance/mobility programs',
      'Direct transition from clinical rehab into supervised strength training',
      'WhatsApp follow-up guidance & structured home mobility plans',
    ],
    gallery: [
      {
        src: '/images/syro-recovery-suite.jpg',
        alt: 'Clinical recovery and physiotherapy suite at Sweat N Heal Dahisar East',
        caption: 'Dedicated clinical recovery & mobility suite',
      },
      {
        src: '/images/coach-session.jpg',
        alt: 'Dr. Siddhesh Patekar guiding corrective biomechanics and rehab movement',
        caption: '1-on-1 corrective exercise & joint rehabilitation',
      },
      {
        src: '/images/syro-eats-lounge.jpg',
        alt: 'Consultation desk for physiotherapy assessments and nutrition planning',
        caption: 'Private consultation, posture diagnostics & recovery planning',
      },
      {
        src: '/images/syro-running-track.jpg',
        alt: 'Return-to-sport gait and functional conditioning lane at Sweat N Heal',
        caption: 'Return-to-sport gait & functional conditioning lane',
      },
    ],
    trainerSpotlight: {
      name: 'Dr. Siddhesh Patekar',
      role: 'Founder & Lead Physiotherapist · Sweat N Heal',
      experience: '10 years clinical & strength experience · B.P.Th.',
      quote:
        'True healing doesn’t end when the pain fades — it finishes when your spine, knees, and shoulders are strong enough that the injury never returns.',
      image: '/images/coach-session.jpg',
    },
    localTestimonial: {
      quote:
        'Came here for stubborn lower-back pain and stayed for strength training. Dr. Siddhesh takes time to explain the root cause and builds a plan that genuinely works.',
      author: 'Amit V.',
      locality: 'Dahisar East',
      source: 'Verified Google Review · 4.9★',
    },
    howToReach: {
      metro: '5 minutes from Ovaripada Metro Station (Line 7) and 8 minutes from Dahisar Railway Station (East).',
      roadAndAuto:
        'Easy auto-rickshaw and cab access to Shiv Vallabh Cross Road, Kokanipada, Ekata Nagar — right near Shree Suryodaya Building.',
      parking:
        'Ground-level access and convenient neighbourhood parking for physiotherapy patients and senior visitors.',
    },
  },
];

export const ADDITIONAL_NETWORK_AREAS = [
  {
    name: 'Strength & Fitness Wing — Dahisar East',
    address: 'Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Kokanipada, Ekata Nagar, Dahisar East 400068',
    hours: 'Mon–Sat 6:00 AM – 11:00 PM · Sun 8:00 AM – 1:00 PM',
    phone: '+91 98672 01904',
    status: '4.9★ · Doctor-Supervised Strength Floor',
  },
  {
    name: 'Physio & Rehab Clinic — Dr. Siddhesh Patekar',
    address: 'Wing-D, G-Wing, Shiv Vallabh Cross Road, Kokanipada, Ekata Nagar, Dahisar East 400068',
    hours: 'Mon–Sat 6:00 AM – 11:00 PM · Sun 8:00 AM – 1:00 PM (By Slot)',
    phone: '+91 98672 01904',
    status: 'Back · Knee · Shoulder · Sports Rehab',
  },
];

export function getLocationBySlug(slug: string): BranchLocation | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
