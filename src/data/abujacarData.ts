export type PrimaryCategory = 'All' | 'Economy Cars' | 'Luxury Cars' | 'SUVs' | 'Vans';

export type VehicleTypeSlug =
  | 'all'
  | 'economy-cars'
  | 'luxury-cars'
  | 'suvs'
  | 'vans'
  | 'sedan'
  | 'trucks'
  | 'pickups'
  | 'electric-vehicles'
  | 'hatchback'
  | 'hybrid-cars';

export interface VehicleCategory {
  id: VehicleTypeSlug;
  label: string;
  group: 'primary' | 'body-type';
  sourceUrl: string;
}

export interface VehicleListing {
  id: string;
  name: string;
  subtitle?: string;
  priceDisplay: string | null;
  priceNumeric: number | null;
  categories: VehicleTypeSlug[];
  primaryLabel: string;
  bodyTypeLabel: string;
  description: string;
  fullHighlights?: string[];
  image: string;
  sourceUrl: string;
  specs?: { label: string; value: string }[];
  isFeaturedFlagship?: boolean;
}

export interface FeaturedHighlight {
  title: string;
  description: string;
}

export interface BookingStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  initial: string;
  rating: number;
  quote: string;
}

export interface WhyChooseStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  description: string;
  contextTitle?: string;
}

export interface PromotionOffer {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  details: string;
  ctaLabel: string;
  secondaryNote: string;
  secondaryCtaLabel: string;
  image?: string;
  sourceUrl: string;
}

export interface AppBenefit {
  id: string;
  title: string;
  description: string;
}

export interface VideoItem {
  id: string;
  title: string;
  videoUrl: string;
  durationLabel: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Abuja Car',
  tagline: 'Drive More, Worry Less.',
  subtagline: 'Car deals made easy.',
  mission:
    'Our mission is to provide seamless car buy/sell experiences that empower our customers to explore with confidence and style.',
  address: '102 Ahmadu Bello Wy, Kado, Abuja 900108, Federal Capital Territory',
  phone: '+234 808 535 9774',
  phoneHref: 'https://wa.me/2348085359774',
  email: 'support@abujacar.com',
  emailHref: 'mailto:support@abujacar.com',
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  websiteUrl: 'https://abujacar.com/',
  shopUrl: 'https://abujacar.com/shop/',
  appDownloadUrl: 'https://abujacar.com/download-abuja-car',
  aboutUrl: 'https://abujacar.com/about-us/',
  teamUrl: 'https://abujacar.com/team/',
  faqUrl: 'https://abujacar.com/faqs/',
  contactUrl: 'https://abujacar.com/contact-us/',
  blogUrl: 'https://abujacar.com/blog/',
  logoPath: '/assets/abujacar/brand-logo.jpg',
};

export const HERO_IMAGE = '/src/assets/images/hero_abuja_luxury_car_1796808070334.jpg';

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  { id: 'all', label: 'All Vehicles', group: 'primary', sourceUrl: 'https://abujacar.com/shop/' },
  { id: 'economy-cars', label: 'Economy Cars', group: 'primary', sourceUrl: 'https://abujacar.com/#tab-economycars' },
  { id: 'luxury-cars', label: 'Luxury Cars', group: 'primary', sourceUrl: 'https://abujacar.com/#tab-luxurycars' },
  { id: 'suvs', label: 'SUVs', group: 'primary', sourceUrl: 'https://abujacar.com/product-category/suv/' },
  { id: 'vans', label: 'Vans', group: 'primary', sourceUrl: 'https://abujacar.com/product-category/van/' },
  { id: 'sedan', label: 'Sedan', group: 'body-type', sourceUrl: 'https://abujacar.com/product-category/sedan/' },
  { id: 'trucks', label: 'Trucks', group: 'body-type', sourceUrl: 'https://abujacar.com/product-category/trucks/' },
  { id: 'pickups', label: 'Pickups', group: 'body-type', sourceUrl: 'https://abujacar.com/product-category/pickups/' },
  {
    id: 'electric-vehicles',
    label: 'Electric Vehicles',
    group: 'body-type',
    sourceUrl: 'https://abujacar.com/product-category/electric-vehicles/',
  },
  { id: 'hatchback', label: 'Hatchback', group: 'body-type', sourceUrl: 'https://abujacar.com/product-category/hatchback/' },
  { id: 'hybrid-cars', label: 'Hybrid Cars', group: 'body-type', sourceUrl: 'https://abujacar.com/product-category/hybrid-cars/' },
];

export const FEATURED_VEHICLE = {
  id: 'mclaren-765lt-spider',
  name: 'McLaren 765LT Spider',
  category: 'Luxury Cars',
  image: '/src/assets/images/featured_mclaren_765lt_spider_1796808070165.jpg',
  highlights: [
    {
      title: 'Performance and speed',
      description:
        'This car likely offers high performance and acceleration, giving renters an exhilarating driving experience with top-tier engineering and power.',
    },
    {
      title: 'Style and prestige',
      description:
        'Renting a high-end car like this can make a strong impression, especially for events or special occasions, adding a sense of luxury and exclusivity.',
    },
  ] as FeaturedHighlight[],
  specs: [
    { value: '755 hp', label: 'Horsepower' },
    { value: '4.0-liter', label: 'Twin-turbocharged V8' },
    { value: '205 mph', label: '(330 km/h) Top Speed' },
    { value: '2.7 sec', label: '0–60 mph' },
  ],
};

export const VERIFIED_LISTINGS: VehicleListing[] = [
  {
    id: 'mclaren-765lt-spider',
    name: 'McLaren 765LT Spider',
    subtitle: 'Featured Exotic Showcase',
    priceDisplay: 'Available for Rental Inquiry',
    priceNumeric: null,
    categories: ['luxury-cars'],
    primaryLabel: 'Luxury Cars',
    bodyTypeLabel: 'Exotic Convertible',
    description:
      'High performance and acceleration, giving renters an exhilarating driving experience with top-tier engineering and power, paired with style and prestige for events or special occasions.',
    image: '/src/assets/images/featured_mclaren_765lt_spider_1796808070165.jpg',
    sourceUrl: 'https://abujacar.com/',
    isFeaturedFlagship: true,
    specs: [
      { label: 'Horsepower', value: '755 hp' },
      { label: 'Engine', value: '4.0-liter Twin-turbocharged V8' },
      { label: 'Top Speed', value: '205 mph (330 km/h)' },
      { label: '0–60 mph', value: '2.7 sec' },
    ],
  },
  {
    id: '2023-mercedes-benz-maybach-s680',
    name: '2023 Mercedes-Benz Maybach S680 (V12)',
    subtitle: 'Ultra-Luxury Flagship',
    priceDisplay: '₦450,000,000.00',
    priceNumeric: 450000000,
    categories: ['luxury-cars', 'sedan', 'hybrid-cars'],
    primaryLabel: 'Luxury Cars',
    bodyTypeLabel: 'Sedan',
    description:
      'ULTRA-LUXURY FLAGSHIP — The 2023 Mercedes-Maybach S680 V12 in Diamond white / Obsidian Black with two-tone icon finish, combining handcrafted limousine comfort with legendary V12 power.',
    fullHighlights: [
      'Exclusive Diamond White Metallic / Obsidian Black factory two-tone finish with illuminated Maybach grille',
      'Executive rear lounge seating with massage functions, Nappa leather, and 64-color active ambient lighting',
      'MBUX Infotainment with OLED central display, Burmester 4D surround sound, and AR navigation',
      'E-Active Body Control suspension, night vision assist, 360° camera, and autonomous parking assist',
    ],
    image: '/src/assets/images/listing_maybach_s680_1796808070788.jpg',
    sourceUrl: 'https://abujacar.com/product/2026-toyota-c-hr/',
    specs: [
      { label: 'Engine', value: '6.0L Twin-Turbo V12' },
      { label: 'Horsepower', value: '621 hp / 900 Nm' },
      { label: '0–100 km/h', value: '~4.5 sec' },
      { label: 'Drivetrain', value: '4MATIC AWD · 9-Speed' },
      { label: 'Doors / Fuel', value: '4 Doors · Hybrid' },
      { label: 'Transmission', value: 'Automatic' },
    ],
  },
  {
    id: '2026-lamborghini-urus-se',
    name: '2026 Lamborghini Urus SE',
    subtitle: 'Plug-in Hybrid Super SUV',
    priceDisplay: 'Pricing on Request',
    priceNumeric: null,
    categories: ['luxury-cars', 'suvs', 'hybrid-cars'],
    primaryLabel: 'SUVs',
    bodyTypeLabel: 'Hybrid Super SUV',
    description:
      'The Lamborghini Urus SE in racing yellow and black seats is a high-performance luxury SUV that combines supercar speed with SUV practicality, featuring aggressive styling and plug-in Hybrid Super SUV engineering.',
    fullHighlights: [
      'Sport, Corsa, and off-road driving modes with adaptive air suspension and dynamic steering',
      'Premium leather and Alcantara interior with digital cockpit display and ambient lighting',
      'Heated and ventilated seats, premium sound system, and spacious rear seating and cargo space',
      'Sharp aerodynamic body design with LED matrix headlights and large alloy wheels',
    ],
    image: '/src/assets/images/listing_lamborghini_urus_se_1796808071249.jpg',
    sourceUrl: 'https://abujacar.com/product/2023-toyota-corolla/',
    specs: [
      { label: 'Engine', value: '4.0L Twin-Turbo V8' },
      { label: 'Horsepower', value: '~789 hp' },
      { label: '0–100 km/h', value: '~3.3 sec' },
      { label: 'Drivetrain', value: 'All-Wheel Drive (AWD)' },
      { label: 'Mileage', value: '35,000' },
      { label: 'Doors / Fuel', value: '4 Doors · Petrol / PHEV' },
    ],
  },
  {
    id: '2023-ford-escape',
    name: '2023 Ford Escape',
    subtitle: 'Compact SUV',
    priceDisplay: '₦11,550,000.00',
    priceNumeric: 11550000,
    categories: ['economy-cars', 'suvs'],
    primaryLabel: 'Economy Cars',
    bodyTypeLabel: 'SUV',
    description:
      'The 2023 Ford Escape is a compact SUV that blends practicality, modern tech, and multiple engine choices—featuring Ford SYNC 4 infotainment, seating for five, and Ford Co-Pilot360 safety.',
    fullHighlights: [
      'Upgraded cabin centered around Ford SYNC 4 infotainment with wireless smartphone connectivity',
      'Seating for five with flexible cargo space for groceries, luggage, or weekend trips',
      'Standard Ford Co-Pilot360 safety suite: lane-keeping assist, blind-spot monitoring, and automatic emergency braking',
      'Smooth, comfortable ride tuned for both city driving and highway cruising',
    ],
    image: '/src/assets/images/listing_ford_escape_2023_1796808071850.jpg',
    sourceUrl: 'https://abujacar.com/product/2023-ford-escape/',
    specs: [
      { label: 'Mileage', value: '11,500' },
      { label: 'Transmission', value: 'Automatic' },
      { label: 'Fuel Type', value: 'Petrol' },
      { label: 'Doors', value: '4 Doors' },
      { label: 'Safety', value: 'Ford Co-Pilot360' },
      { label: 'Infotainment', value: 'Ford SYNC 4' },
    ],
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: '01',
    title: 'Browse Our Fleet',
    description:
      'Explore our selection of luxury and exotic cars online. Filter by brand, model, and availability to find the perfect vehicle for your experience.',
  },
  {
    number: '02',
    title: 'Choose Your Car',
    description:
      'Once you’ve found the car you want, get in touch or choose the rental dates and review the details, including pricing and any special requirements.',
  },
  {
    number: '03',
    title: 'Complete Your Booking',
    description:
      'Fill out a simple reservation form with your personal information, driver’s license details, and insurance preferences. Secure your booking with a deposit or full payment.',
  },
  {
    number: '04',
    title: 'Pick Up or Delivery',
    description:
      'Choose to either pick up your vehicle from our location or have it delivered to your address. We ensure a seamless handover so you can hit the road and enjoy your luxury ride.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'evan-b',
    name: 'Evan B.',
    initial: 'E',
    rating: 4,
    quote:
      'I rented the McLaren 765LT for a weekend, and it was absolutely amazing. The car was in perfect condition, and the booking process was super easy. Highly recommend!',
  },
  {
    id: 'sarah-t',
    name: 'Sarah T.',
    initial: 'S',
    rating: 5,
    quote:
      'I rented a sedan for a week and it was perfect for my family trip. The vehicle was comfortable, clean, and easy to drive. The customer service was top-notch – they even gave me a free upgrade!',
  },
  {
    id: 'david-k',
    name: 'David K.',
    initial: 'D',
    rating: 5,
    quote:
      'Rented a Mercedes-Benz S-Class for a business trip. The staff made the entire process so easy and efficient, and I felt like I was treated like a VIP.',
  },
  {
    id: 'mike-r',
    name: 'Mike R.',
    initial: 'M',
    rating: 5,
    quote:
      'Amazing experience with the BMW M5! The car was spotless and performed beautifully. Customer service was exceptional from start to finish.',
  },
  {
    id: 'jessica-l',
    name: 'Jessica L.',
    initial: 'J',
    rating: 4,
    quote:
      'Rented an Audi A8 for my wedding. The vehicle was luxurious and clean. Only minor issue was the pickup time was slightly delayed, but overall great service.',
  },
  {
    id: 'alex-m',
    name: 'Alex M.',
    initial: 'A',
    rating: 5,
    quote:
      'Fantastic rental experience! Booked a Tesla Model S for a weekend getaway. The car was in pristine condition and the staff was incredibly helpful and friendly.',
  },
  {
    id: 'linda-s',
    name: 'Linda S.',
    initial: 'L',
    rating: 5,
    quote:
      'Perfect service! Rented a Range Rover for a family vacation. Spacious, comfortable, and exactly what we needed. Will definitely rent again!',
  },
  {
    id: 'robert-h',
    name: 'Robert H.',
    initial: 'R',
    rating: 4,
    quote:
      'Good experience overall. Rented a Porsche 911 for a special occasion. Car was amazing to drive, just wish the return process was a bit faster.',
  },
];

export const WHY_CHOOSE_STATS: WhyChooseStat[] = [
  {
    id: 'experience',
    value: 10,
    suffix: '+',
    label: 'Years of Experience',
    contextTitle: '10+ years',
    description:
      'Over a decade of expertise in car business across the country. Our extensive fleet includes options for every need—whether it’s a family road trip, a weekend getaway, or a stylish drive around town.',
  },
  {
    id: 'models',
    value: 300,
    suffix: '+',
    label: 'Vehicle Models',
    contextTitle: '300+ models',
    description:
      'Choose from a variety of compact sedans, spacious SUVs, and luxury options for a family road trip, a weekend getaway, or a stylish drive around town.',
  },
  {
    id: 'support',
    value: 24,
    suffix: '/7',
    label: 'Customer Support',
    contextTitle: '24/7 support & assistance',
    description:
      'Dedicated customer service, available around the clock to assist you with any questions, emergencies, or concerns—ensuring you’re never left stranded, no matter where your journey takes you.',
  },
  {
    id: 'customers',
    value: 10,
    suffix: 'K+',
    label: 'Happy Customers',
    contextTitle: '10K+ Happy customers',
    description:
      'We take pride in providing exceptional service that meets the unique needs of every traveler.',
  },
  {
    id: 'satisfaction',
    value: 94,
    suffix: '%',
    label: 'Customer Satisfaction',
    contextTitle: '94% Customer satisfaction',
    description:
      'Our commitment to providing excellent service keeps our customers coming back.',
  },
];

export const PROMOTIONS: PromotionOffer[] = [
  {
    id: 'suv-discount',
    kicker: 'Enjoy extra miles with our best deal',
    headline: '20% Off on all SUV rentals for bookings',
    subheadline: 'SUV Rental Offer',
    details: 'Enjoy extra miles with our best deal on SUV bookings across Abuja.',
    ctaLabel: 'Show More',
    secondaryNote: 'Get your car inventory live on Abuja',
    secondaryCtaLabel: 'Contact Now',
    image: '/src/assets/images/promo_luxury_suv_road_1796808072221.jpg',
    sourceUrl: 'https://abujacar.com/product-category/suv/',
  },
  {
    id: 'weekend-warrior',
    kicker: 'Weekend warrior deal',
    headline: 'Save 30% on transfers!',
    subheadline: 'Weekend Travel & Transfers',
    details:
      "Are you ready to hit the road for a weekend getaway? Whether it's a business trip, family visit, or a spontaneous adventure, our Weekend Warrior Deal has got you covered!",
    ctaLabel: 'Show More',
    secondaryNote: 'Join our business car rental program',
    secondaryCtaLabel: 'Contact Us',
    sourceUrl: 'https://abujacar.com/contact-us/',
  },
];

export const APP_BENEFITS: AppBenefit[] = [
  {
    id: 'quick-booking',
    title: 'Quick & Easy Booking',
    description: 'Find available cars, check prices, and make reservations in minutes',
  },
  {
    id: 'exclusive-discounts',
    title: 'Exclusive Discounts',
    description: 'Get app-only deals and discounts on your next rental',
  },
  {
    id: '24-7-access',
    title: '24/7 Access',
    description: 'Rent anytime, anywhere, with all your booking info in one place',
  },
  {
    id: 'seamless-navigation',
    title: 'Seamless Navigation',
    description: 'Use in-app directions to pick up and drop off locations with ease',
  },
];

export const VIDEO_GALLERY: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'Abuja Car Showcase I',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    durationLabel: 'Featured Clip',
  },
  {
    id: 'vid-2',
    title: 'Abuja Car Showcase II',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    durationLabel: 'Featured Clip',
  },
  {
    id: 'vid-3',
    title: 'Abuja Car Showcase III',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    durationLabel: 'Featured Clip',
  },
  {
    id: 'vid-4',
    title: 'Abuja Car Showcase IV',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    durationLabel: 'Featured Clip',
  },
  {
    id: 'vid-5',
    title: 'Abuja Car Showcase V',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    durationLabel: 'Featured Clip',
  },
  {
    id: 'vid-6',
    title: 'Abuja Car Showcase VI',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    durationLabel: 'Featured Clip',
  },
  {
    id: 'vid-7',
    title: 'Abuja Car Showcase VII',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    durationLabel: 'Featured Clip',
  },
];

export const PARTNER_LOGOS = [
  { id: 'partner-1', src: '/assets/abujacar/partner-1-1.webp', alt: 'Abuja Car Partner Brand 1' },
  { id: 'partner-2', src: '/assets/abujacar/partner-2-1.webp', alt: 'Abuja Car Partner Brand 2' },
  { id: 'partner-3', src: '/assets/abujacar/partner-3.webp', alt: 'Abuja Car Partner Brand 3' },
  { id: 'partner-4', src: '/assets/abujacar/partner-4.webp', alt: 'Abuja Car Partner Brand 4' },
  { id: 'partner-5', src: '/assets/abujacar/partner-5.webp', alt: 'Abuja Car Partner Brand 5' },
  { id: 'partner-6', src: '/assets/abujacar/partner-6.webp', alt: 'Abuja Car Partner Brand 6' },
  { id: 'partner-7', src: '/assets/abujacar/partner-7.webp', alt: 'Abuja Car Partner Brand 7' },
];

export const ABOUT_INFO = {
  headline: 'Discover Trusted Deals Across Abuja',
  lead: 'Buy, sell, and explore quality cars and everyday products through a marketplace built for convenience, trust, and real value.',
  activeUsers: '50K+',
  activeUsersLabel: 'Active Users Connecting Buyers & Sellers Across Nigeria',
  story:
    'At Abuja Car, we connect buyers and sellers through a simple and reliable platform designed for everyday needs. From quality vehicles to used products, we make it easier for people across Nigeria to discover great deals with confidence.',
  quote:
    '“Our platform is designed to help people buy and sell with confidence. We focus on trusted listings, smooth communication, and a growing marketplace where everyone can discover value every day.”',
  quoteAttribution: 'CEO, Abuja Car',
  editorialNote:
    'Abuja Car operates its showroom at 102 Ahmadu Bello Wy, Kado, Abuja alongside lifestyle experiences like CAFEBYABUJACAR in Wuse 2.',
};

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  category: string;
  excerpt: string;
  url: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bmw-m5-nigeria',
    title: 'First 2025 BMW M5 in Nigeria, Few Month Ago.',
    date: 'May 25, 2026',
    author: 'ABUJACAR',
    category: 'News',
    excerpt:
      'The First 2025 BMW M5 has finally touched down in Nigeria. CEO Abujacar took it out for a spin in Abuja and branched to CAFEBYABUJACAR in Wuse 2. Abujacar isn’t just about cars—it’s lifestyle, culture, and the future of automobile in Nigeria.',
    url: 'https://abujacar.com/first-2025-bmw-m5-in-nigeria-few-month-ago/',
  },
  {
    id: 'gta-abujacar-edition',
    title: 'GTA: ABUJACAR EDITION.',
    date: 'May 23, 2026',
    author: 'ABUJACAR',
    category: 'News',
    excerpt: 'Featured community automotive showcase from Abuja Car.',
    url: 'https://abujacar.com/gta-abujacar-edition/',
  },
  {
    id: 'upcoming-cars-nigeria-2026',
    title: 'Upcoming Cars in Nigeria (2026): Trends, Models, and What to Expect',
    date: 'May 14, 2026',
    author: 'ABUJACAR',
    category: 'News',
    excerpt:
      'Covers the rise of fuel-efficient SUVs (Toyota RAV4 Hybrid, Hyundai Tucson, Kia Sportage, Honda CR-V hybrid), compact urban sedans (Toyota Corolla, Honda Civic, Hyundai Elantra), and the growing used (“Tokunbo”) ecosystem across Nigeria.',
    url: 'https://abujacar.com/upcoming-cars-in-nigeria-2026-trends-models-and-what-to-expect/',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Daniel Okafor',
    role: 'Founder & Chief Executive Officer',
    bio: 'Daniel leads Abuja Car with a vision to make buying and selling vehicles and everyday products easier, safer, and more accessible across Nigeria, overseeing business strategy, partnerships, and platform innovation.',
  },
  { name: 'Ibrahim Musa', role: 'Operations Manager' },
  { name: 'David Okafor', role: 'Sales Lead' },
  { name: 'Samuel Ade.', role: 'Customer Support' },
  { name: 'Daniel Bello', role: 'Marketing Strategist' },
  { name: 'Emmanuel Y.', role: 'Platform Coordinator' },
  { name: 'Michael Eze', role: 'Tech Lead' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Abuja Car?',
    answer:
      'Abuja Car is an online marketplace where users can buy and sell cars, vehicles, and a wide range of used products quickly and easily.',
  },
  {
    question: 'Can I sell products other than cars?',
    answer:
      'Yes. Besides cars, you can list and sell various used products such as electronics, furniture, gadgets, auto parts, and more.',
  },
  {
    question: 'How do I post an ad on Abuja Car?',
    answer:
      'Simply create an account, upload clear photos of your item, add a description, set your price, and publish your listing.',
  },
  {
    question: 'Is Abuja Car free to use?',
    answer:
      'Basic browsing and listing may be free, although some premium promotional features may require payment.',
  },
  {
    question: 'How do I know if a seller is genuine?',
    answer:
      'We encourage users to verify product details, inspect items physically when possible, and communicate carefully before making payments.',
  },
  {
    question: 'Can I edit or remove my listing later?',
    answer:
      'Yes. Sellers can update, edit, or remove their listings anytime through their account dashboard.',
  },
  {
    question: 'Does Abuja Car handle payments or delivery?',
    answer:
      'No. Abuja Car serves as a marketplace platform connecting buyers and sellers. Payment and delivery arrangements are handled directly between users.',
  },
  {
    question: 'How long does my listing stay active?',
    answer:
      'Listings remain active for a specific period depending on the listing type and platform policy.',
  },
];
