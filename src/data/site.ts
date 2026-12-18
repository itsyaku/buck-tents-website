export const site = {
  name: 'Buck Tents',
  legalName: 'Buck Tents',
  url: 'https://www.bucktents.co.za',
  tagline: 'Luxury safari lodge tents, handcrafted in Mossel Bay',
  description:
    'Buck Tents designs, engineers and installs bespoke luxury safari lodge tents for glamping resorts, game lodges and private retreats worldwide. Handcrafted in Mossel Bay, South Africa, and built to last 30+ years.',
  phone: '+27 72 441 2625',
  phoneHref: 'tel:+27724412625',
  whatsapp: 'https://wa.me/27724412625',
  email: 'info@bucktents.co.za',
  address: {
    street: '78B Bland Street',
    city: 'Mossel Bay',
    postalCode: '6500',
    region: 'Western Cape',
    country: 'South Africa',
    lat: -34.181696,
    lng: 22.144372,
  },
  mapsLink: 'https://www.google.com/maps/place/78+Bland+St,+Mossel+Bay,+6500/',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300.617669345608!2d22.142183315752913!3d-34.18169154279828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dd66a1d9fd077dd%3A0x473b9a66045e2fff!2s78%20Bland%20St%2C%20Mossel%20Bay%2C%206500!5e0!3m2!1sen!2sza',
  social: {
    facebook: 'https://www.facebook.com/BuckTents/',
    instagram: 'https://www.instagram.com/buck.tents/',
    youtube: 'https://www.youtube.com/channel/UCXnXXDR2IvWqmpQNsPy6FaA',
    linkedin: 'https://www.linkedin.com/company/103648655/',
  },
  // Carried over from the current site — verify before launch.
  rating: { value: '4.4', count: 184, source: 'Google' },
  /**
   * All forms POST here. The route (src/pages/api/enquiry.ts) emails the enquiry through the bucktents.co.za mail server (SMTP).
   * The receiving inbox and sender address are environment variables (FORM_TO, FORM_FROM), not code —
   * see .env.example. FORM_TO defaults to the Creative Africa test inbox until launch.
   */
  formEndpoint: '/api/enquiry/',
  /**
   * Google Tag Manager container (the one the WordPress site used). It holds GA4 (G-X0TBW2MG9N,
   * property 465915824) and Google Ads (AW-16815321230). It only loads on these hosts, so testing on
   * buck-tents.vercel.app or localhost doesn't skew the data; add ?gtm_debug to a test URL to load it anyway.
   */
  gtmId: 'GTM-NLQBRVG5',
  liveHosts: ['www.bucktents.co.za', 'bucktents.co.za'],
  videos: {
    documentary: 'w1dd5n6LhEQ',
    tentsOverview: 'YRH7KWjvtOo',
    montagu: 'yUowOhs8Akc',
    outeniqua: 'PIbvNN463Io',
    robertsonShort: 'OFMr7p9_z08',
  },
  /** Upload date and length of each YouTube video, for VideoObject structured data (read from YouTube, 18 Dec 2026). */
  videoMeta: {
    w1dd5n6LhEQ: { uploadDate: '2025-09-17T03:22:22-07:00', duration: 'PT3M3S' },
    YRH7KWjvtOo: { uploadDate: '2025-09-09T02:33:21-07:00', duration: 'PT0M55S' },
    yUowOhs8Akc: { uploadDate: '2024-08-20T00:32:18-07:00', duration: 'PT0M12S' },
    PIbvNN463Io: { uploadDate: '2024-08-20T01:58:37-07:00', duration: 'PT3M52S' },
    OFMr7p9_z08: { uploadDate: '2025-09-09T00:55:43-07:00', duration: 'PT0M56S' },
  } as Record<string, { uploadDate: string; duration: string }>,
  /** What Buck Tents makes and knows, for structured data and llms.txt. */
  expertise: [
    'Safari lodge tents',
    'Glamping tents',
    'Canvas tent manufacturing',
    'Glamping resort design',
    'Turnkey tent installation',
    'Wood-fired hot tubs',
    'Canvas outdoor blinds',
  ],
};

export const nav = [
  { label: 'Our Tents', href: '/lodge-tents/', mega: true },
  { label: 'About', href: '/about-buck-tents/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Blinds', href: '/canvas-outdoor-blinds/' },
  { label: 'Hot Tubs', href: '/lodge-tents/hot-tubs/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];
