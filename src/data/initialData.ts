import type { Service, Stylist, Review } from '../types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'srv-1',
    name: 'Signature HydraFacial MD',
    category: 'Skin',
    price: 135,
    duration: 60,
    description: 'An advanced medical-grade treatment that cleanses, exfoliates, extracts, and hydrates your skin using proprietary vortex technology.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    benefits: [
      'Deeply cleanses clogged pores and removes blackheads',
      'Infuses nourishing serums with antioxidants and hyaluronic acid',
      'Improves skin texture, tone, and reduces fine lines',
      'Provides an immediate, radiant luxury glow with zero downtime'
    ],
    procedure: [
      'Cleanse & Peel: Gentle exfoliation and active resurfacing',
      'Extract & Hydrate: Painless automated suction extracts impurities',
      'Fuse & Protect: Antioxidants and Peptides are saturated into the skin',
      'LED Light Therapy: Calm redness and stimulate natural collagen production'
    ]
  },
  {
    id: 'srv-2',
    name: 'Royal Balayage & Blowout',
    category: 'Hair',
    price: 195,
    duration: 120,
    description: 'Hand-painted premium highlights that create a natural, sun-kissed look, paired with a nourishing moisture treatment and signature blowout.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80',
    benefits: [
      'Individually customized hair coloring technique',
      'Lighter, softer, and more blended regrowth lines',
      'Includes premium Olaplex structural bonding treatment',
      'Finished with a voluminous luxury blowout styling session'
    ],
    procedure: [
      'Personal consultations for tailored shade mapping',
      'Precision hand-painting color application',
      'Bond-building nourishing wash & restorative hair mask',
      'Professional round-brush blowout styling and heat protection finishing'
    ]
  },
  {
    id: 'srv-3',
    name: 'Rose Petal Infused Luxury Manicure',
    category: 'Nails',
    price: 65,
    duration: 45,
    description: 'A deeply relaxing hand ritual featuring warm rose water soak, organic sugar exfoliation, gentle massage, and flawless gel polish styling.',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    benefits: [
      'Softens skin using natural rose oil extracts',
      'Revitalizes hands with a micro-buffing organic scrub',
      'Relieves muscle tension with custom warm-stone massage',
      'Long-lasting glossy gel polish that lasts up to 3 weeks'
    ],
    procedure: [
      'Warm sanitizing bath with fresh rose petals and mineral salts',
      'Nail shaping, cuticle grooming, and light surface buffing',
      'Hand and forearm massage with organic lavender-infused hot oil',
      'Precision base coat, gel color curing, and nourishing cuticle serum application'
    ]
  },
  {
    id: 'srv-4',
    name: 'Glow Bridal Makeup Artistry',
    category: 'Makeup',
    price: 240,
    duration: 90,
    description: 'High-definition airbrush makeup application crafted by master artists to deliver a flawless, timeless look for your special day.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80',
    benefits: [
      'Custom color-matching and facial structure contouring',
      'Long-wear airbrush formulation designed for flash photography',
      'Includes premium cruelty-free false lash applications',
      'Full skin prepping to ensure cosmetics remain fresh for 16 hours'
    ],
    procedure: [
      'Hyaluronic primer application and custom eye makeup design',
      'Premium airbrush foundation blending for seamless coverage',
      'Symmetric highlighting, sculpting, and blush details',
      'Long-lasting lock-in setting spray and precision lash placement'
    ]
  },
  {
    id: 'srv-5',
    name: 'Himalayan Salt Stone Massage',
    category: 'Spa',
    price: 155,
    duration: 90,
    description: 'A therapeutic massage utilizing warm hand-carved salt stones to ground your body, balance energy pathways, and relieve muscle tightness.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80',
    benefits: [
      'Provides 84 essential minerals to revitalize tired skin',
      'Infuses deep heat into muscle tissue to soothe chronic stiffness',
      'Generates negative ions to improve sleep quality and ease stress',
      'Helps detoxify the body and improve blood circulation'
    ],
    procedure: [
      'Gentle pressure massage to warm up back and shoulder muscles',
      'Gliding stroke therapy using heated salt stones and organic oils',
      'Focal-point placement of warm stones along meridian lines',
      'Deep relaxation techniques to restore body balance and energy'
    ]
  },
  {
    id: 'srv-6',
    name: 'Charcoal Detox Stem-Cell Facial',
    category: 'Skin',
    price: 160,
    duration: 75,
    description: 'An intensive anti-aging facial combining activated charcoal purifiers with plant stem-cell serums for cell renewal.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80',
    benefits: [
      'Draws out micro-toxins and deeply purifies dermal layers',
      'Accelerates cell turnover and boosts skin elasticity',
      'Instantly plumps and tightens sagging skin',
      'Improves clarity and diminishes age spots'
    ],
    procedure: [
      'Deep steam cleansing and charcoal exfoliating mask',
      'Gentle ultrasonic extractions of toxins and impurities',
      'Acupressure facial massage with pure plant stem-cell ampoule',
      'Algae peel-off cooling mask to lock in active nutrients'
    ]
  }
];

export const INITIAL_STYLISTS: Stylist[] = [
  {
    id: 'sty-1',
    name: 'Victoria Stone',
    role: 'Lead Dermal Specialist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Victoria has over 12 years of clinical aesthetics experience. She specializes in customizing advanced skin resurfacing treatments and organic facials.',
    specialties: ['HydraFacial MD', 'Microneedling', 'Chemical Peels', 'Collagen Therapies'],
    rating: 4.9
  },
  {
    id: 'sty-2',
    name: 'Dominic Thorne',
    role: 'Master Creative Director',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Trained in Paris and Milan, Dominic is a wizard with custom coloring, balayage, and texturizing cuts that complement your facial features.',
    specialties: ['Balayage Artistry', 'Precision Layer Cuts', 'Hair Botox Treatments'],
    rating: 4.8
  },
  {
    id: 'sty-3',
    name: 'Mia Vance',
    role: 'Creative Nail Artisan',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    bio: 'Mia is known for her meticulous attention to detail and hand-painted nail designs, transforming manicures into bespoke luxury accessories.',
    specialties: ['3D Nail Artistry', 'Gel Extensions', 'Paraffin Spa Therapy', 'Nail Care'],
    rating: 5.0
  },
  {
    id: 'sty-4',
    name: 'Elena Rostova',
    role: 'Elite Makeup Designer',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    bio: 'Elena works with fashion shows and high-profile bridal events. She excels in creating effortless, timeless, and photogenic makeup.',
    specialties: ['Airbrush Makeup', 'Bridal Glamour', 'Editorial Styling', 'Contouring'],
    rating: 4.9
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Charlotte Sterling',
    rating: 5,
    comment: 'The HydraFacial here is an absolute dream! My skin has never looked so clear and radiant. The luxury blush atmosphere and tea served made me feel like royalty.',
    date: '2026-05-15',
    serviceId: 'srv-1'
  },
  {
    id: 'rev-2',
    customerName: 'Aria Montgomery',
    rating: 5,
    comment: 'Dominic Thorne is a genius! He worked magic with my highlights. The balayage looks incredibly natural and the blowout lasted for days. Highly recommend!',
    date: '2026-05-28',
    serviceId: 'srv-2'
  },
  {
    id: 'rev-3',
    customerName: 'Vivian Vance',
    rating: 5,
    comment: 'The rose petal manicure is so relaxing. They massaged my hands with hot stones and the paint job by Mia is absolutely flawless. Best parlor in town!',
    date: '2026-06-02',
    serviceId: 'srv-3'
  },
  {
    id: 'rev-4',
    customerName: 'Seraphina Rose',
    rating: 5,
    comment: 'Had the salt stone massage and it melted away all my stress. The environment is quiet, beautifully decorated with pastel pink and green, and very calming.',
    date: '2026-06-08',
    serviceId: 'srv-5'
  }
];
