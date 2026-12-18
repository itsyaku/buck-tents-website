export type TentGroup = 'suite' | 'family' | 'venue' | 'compact';

export interface Tent {
  slug: string;
  name: string;
  fullName: string;
  group: TentGroup;
  tagline: string;
  summary: string;
  footprint: string;
  dims: { label: string; value: string }[];
  idealUse?: string;
  capacity?: string;
  setup?: string;
  hero: string;
  heroAlt: string;
  card: string;
  plans: { src: string; alt: string }[];
  gallery: { src: string; alt: string }[];
  body: { heading?: string; paragraphs?: string[]; bullets?: string[] }[];
  specs?: { label: string; value: string }[];
  video?: { id: string; title: string; poster: string };
  hotTubNote?: string;
  /** ZAR, ex VAT unless priceNote says otherwise. Carried over from the current price list — verify before publishing. */
  price?: { base?: number; roofWalls?: number; liner?: number; flat?: number; note?: string };
  bestseller?: boolean;
}

export const groups: Record<TentGroup, { label: string; blurb: string }> = {
  suite: { label: 'Couples & suites', blurb: 'Single-room lodge suites with en-suite bathroom and covered veranda.' },
  family: { label: 'Family & multi-room', blurb: 'Two and three bedroom structures around a shared living space.' },
  venue: { label: 'Venues & commercial', blurb: 'Restaurants, spas, bars, receptions and lounges under canvas.' },
  compact: { label: 'Compact & DIY', blurb: 'Self-assembly glamping units and heirloom camping tents.' },
};

export const tents: Tent[] = [
  {
    slug: 'glentana-safari-tent',
    name: 'Glentana',
    fullName: 'Glentana Safari Tent',
    group: 'suite',
    tagline: 'The compact suite that doubles as a spa, office or reception.',
    summary:
      'A 4 m wide canvas body with a 2 m covered veranda. Perfect as an en-suite bedroom, a treatment room, a reception or a viewing deck.',
    footprint: '4 × 6 m',
    dims: [
      { label: 'Overall', value: '4 × 6 m' },
      { label: 'Living area', value: '4 × 4 m' },
      { label: 'Veranda', value: '2 × 4 m' },
    ],
    idealUse: 'Reception · Office · Spa · Overnighter',
    capacity: '2 guests',
    setup: '2 days',
    hero: '2602-glentana-front-birds.webp',
    heroAlt: 'Glentana safari tent on a timber deck with a covered veranda',
    card: '2504-glentana-glamping-tent.webp',
    plans: [
      { src: '2511-glentana-spa-buck-tents.webp', alt: 'Glentana spa layout, furnished floor plan' },
      { src: '2511-glentana-extended-deck-buck-tents.webp', alt: 'Glentana with extended deck, furnished floor plan' },
      { src: '2511-glentana-plan.webp', alt: 'Glentana dimensioned plan, 4 × 6 m' },
    ],
    gallery: [
      { src: '2602-glentana-safari-lodge-tent.webp', alt: 'Glentana safari lodge tent raised on a timber deck' },
      { src: '2602-spa-1.webp', alt: 'Glentana tent fitted out as a spa treatment room' },
      { src: '2602-glentana-buck-tents-view.jpg', alt: 'Treatment beds inside a Glentana spa tent overlooking forest' },
      { src: '2503-glentana-safari-lodge-tent-b.webp', alt: 'Glentana tent on stilts in arid landscape' },
      { src: '2602-spa-2.webp', alt: 'Glentana spa interior with timber screens' },
      { src: '2503-glentana-safari-lodge-tent-inside-1.webp', alt: 'Empty Glentana interior showing canvas walls and windows' },
      { src: '2511-glentana-spa-3-buck-tents.webp', alt: 'Cluster of Glentana spa tents among boulders' },
      { src: '2602-glentana-top.webp', alt: 'Aerial view of Glentana tents linked by pathways' },
    ],
    body: [
      {
        paragraphs: [
          'The Glentana has a canvas body width of 4 metres and a 2 metre covered veranda. It is perfect as an en-suite bedroom, and equally well suited to a comfortable outdoor living space — a viewing deck, a spa treatment room, an office or a reception area.',
          'The 4 metre width provides ample space inside the tent, and the covered veranda adds a further area that can be put to work however your site needs it.',
        ],
      },
      {
        heading: 'Where Zen meets design',
        paragraphs: [
          'Whether it is tucked away in a rocky desert or nestled deep in a tropical fern forest, the Glentana delivers a high-end, bespoke spa experience that feels completely integrated with the earth. Privacy is the ultimate luxury, and the architecture is built around it.',
        ],
        bullets: [
          'Modular placement — group them into a full spa circuit, or scatter them across a property for total guest isolation.',
          'Immersive views — the design frames the landscape, turning the surrounding greenery into living wallpaper for massage and treatment rooms.',
          'Bohemian elegance — with cobblestone pathways, Moroccan lanterns and plush textiles, the tent becomes an upmarket oasis.',
        ],
      },
    ],
    price: { base: 60000, roofWalls: 72100, liner: 12800 },
  },
  {
    slug: 'ruiterbosch-safari-tent',
    name: 'Ruiterbosch',
    fullName: 'Ruiterbosch Safari Tent',
    group: 'suite',
    tagline: 'A cosy, well-appointed retreat for couples.',
    summary:
      'Bedroom and living area with a full bathroom behind and a 2 m covered veranda in front — the classic couples suite.',
    footprint: '4.5 × 8 m',
    dims: [
      { label: 'Overall', value: '4.5 × 8 m' },
      { label: 'Bathroom', value: '2 × 4.5 m' },
      { label: 'Living / bedroom', value: '4 × 4.5 m' },
      { label: 'Veranda', value: '2 × 4.5 m' },
    ],
    idealUse: 'Couples suite · Spa · Office',
    capacity: '2 – 4 guests',
    setup: '3 days',
    hero: '2602-ruiterbosch-safari.webp',
    heroAlt: 'Ruiterbosch safari tent with open front and furnished deck',
    card: '2504-ruiterbosch-glamping-tent.webp',
    plans: [
      { src: '2510-ruiterbosch-plan.webp', alt: 'Ruiterbosch furnished floor plan' },
      { src: '2602-plan-ruiterbosch.webp', alt: 'Ruiterbosch floor plan with hot tub deck' },
      { src: '2511-ruiterbosch-plan.webp', alt: 'Ruiterbosch dimensioned plan, 4.5 × 8 m' },
      { src: '2403-side-v.jpg', alt: 'Ruiterbosch side elevation drawing' },
    ],
    gallery: [
      { src: '2602-ruiterbosch-serengeti.webp', alt: 'Ruiterbosch bedroom with four-poster bed and bookshelves' },
      { src: '2602-coastal-ruiterbosch.webp', alt: 'Coastal styled Ruiterbosch interior opening to the deck' },
      { src: '2602-interior-riuter-1.webp', alt: 'Ruiterbosch interior with draped four-poster bed' },
      { src: '2503-ruiterbosch-bathroom-glamping.webp', alt: 'Ruiterbosch en-suite bathroom with twin basins' },
      { src: '2602-monkey-ruiterbosch.webp', alt: 'Ruiterbosch tent on a deck surrounded by palms' },
      { src: '2403-safari-tent-buck-tents-3.jpg', alt: 'Ruiterbosch tent at the coast on a timber deck' },
    ],
    body: [
      {
        paragraphs: [
          'The Ruiterbosch provides a cosy and well-appointed retreat that is perfect for couples. The bedroom and living area takes a comfortable double bed with side tables, and still leaves ample space for a writing desk, a relaxing sofa and a petite kitchenette.',
          'The spacious bathroom can accommodate either a refreshing shower or a luxurious bath, along with twin basins and a toilet. Guests can also enjoy an additional outside shower — a simple way to connect with nature.',
          'The two metre covered veranda offers a sheltered spot to curl up with a book, whatever the weather.',
        ],
      },
    ],
    price: { base: 90000, roofWalls: 108000, liner: 21600 },
  },
  {
    slug: 'klein-karoo-safari-tent',
    name: 'Klein Karoo',
    fullName: 'Klein Karoo Safari Tent',
    group: 'suite',
    tagline: 'Our bestseller. Ten metres of space to design without limits.',
    summary:
      'A 4.5 × 10 m suite with bathroom, bedroom, living area and veranda — arranged exactly the way your guests will love it.',
    footprint: '4.5 × 10 m',
    dims: [
      { label: 'Overall', value: '4.5 × 10 m' },
      { label: 'Bathroom', value: '2 × 4.5 m' },
      { label: 'Living / bedroom', value: '6 × 4.5 m' },
      { label: 'Veranda', value: '2 × 4.5 m' },
    ],
    idealUse: 'Couples suite · Small family suite',
    capacity: '2 – 6 guests',
    setup: '3 days',
    hero: '2601-kleinkaroo-buck-tents-horses-ww-1.webp',
    heroAlt: 'Klein Karoo safari tent on open plains with horses grazing in front',
    card: '2504-kleinkaroo-glamping-tent.webp',
    plans: [
      { src: '2510-klein-karoo-3d-plan.webp', alt: 'Klein Karoo furnished floor plan' },
      { src: '2501-klein-karoo-glamping-safari-plan.webp', alt: 'Klein Karoo layout with outdoor bath deck' },
      { src: '2511-kleinkaroo-plan.webp', alt: 'Klein Karoo dimensioned plan, 4.5 × 10 m' },
      { src: '2501-klein-karoo-glamping-safari-side-plan.webp', alt: 'Klein Karoo side elevation drawing' },
    ],
    gallery: [
      { src: '2510-klein-karoo-inside.webp', alt: 'Klein Karoo interior with bed facing glass doors and mountain view' },
      { src: '2504-kleinkaroo-glamping-tent.webp', alt: 'Klein Karoo safari tent at sunset' },
      { src: '2501-klein-karoo-glamping-safari-living.webp', alt: 'Klein Karoo living area and kitchenette' },
      { src: '2501-klein-karoo-glamping-safari-bathroom.webp', alt: 'Klein Karoo bathroom options' },
    ],
    body: [
      {
        paragraphs: [
          'Experience the ultimate in glamping luxury within the Klein Karoo. At 4.5 by 10 metres, a typical arrangement gives a 2 × 4.5 m bathroom, a 3 × 4.5 m bedroom, a 3 × 4.5 m living area and a 2 × 4.5 m veranda — but this versatile tent is an open invitation to design without limits.',
          'Orient the bed toward the veranda for a sense of cosy privacy, or turn it to face the side of the tent and swap a window panel for full glass folding doors, so the day’s first light becomes the centrepiece of every morning.',
          'The bathroom can be open and airy or intimately enclosed. The remaining space is a blank canvas: integrate a compact kitchenette beside a living area, or dedicate the whole expanse to a single luxurious lounge with a coffee nook.',
          'The covered veranda is the stage for tranquil morning coffees, sundown toasts, or simply enjoying the rhythm of the rain.',
        ],
      },
    ],
    price: { base: 112500, roofWalls: 135800, liner: 28800 },
    bestseller: true,
  },
  {
    slug: 'robertson-safari-tent',
    name: 'Robertson',
    fullName: 'Robertson Safari Tent',
    group: 'suite',
    tagline: 'A T-shaped romantic getaway with 4.5 m glass folding doors.',
    summary:
      'Comfortable, luxurious and simple. Room for a freestanding bath, a kitchenette and a bedroom lounge that opens fully to the deck.',
    footprint: '4.5 × 9 m',
    dims: [
      { label: 'Tent walls', value: '4.5 × 9 m' },
      { label: 'Awning', value: '2.25 × 4.5 m' },
      { label: 'Deck (customisable)', value: '7.75 × 11 m' },
    ],
    idealUse: 'Couples suite · Small family suite',
    capacity: '2 – 4 guests',
    setup: '3 days',
    hero: '2602-robertson-serengetti.webp',
    heroAlt: 'Robertson safari tent on the savannah at golden hour',
    card: '2504-robertson-glamping-tent.webp',
    plans: [
      { src: '2511-robertson-desigh-buck-tents.webp', alt: 'Robertson furnished floor plan with deck' },
      { src: '2602-robertson-buck-tents-copper.webp', alt: 'Robertson floor plan, copper bath layout' },
      { src: '2511-robertson-plan.webp', alt: 'Robertson dimensioned plan, 4.5 × 9 m' },
    ],
    gallery: [
      { src: '2602-robertson-buck-tents-roof-side.webp', alt: 'Robertson tent roof seen from above in fynbos' },
      { src: '2602-bed-kitchen.webp', alt: 'Robertson bedroom with draped bed and kitchenette' },
      { src: '2602-robertson-roof.webp', alt: 'Aerial view of the Robertson double roof' },
      { src: '2602-kitchen.webp', alt: 'Robertson kitchenette with timber cabinetry' },
      { src: '2602-robertson-badkamer.webp', alt: 'Copper freestanding bath in a Robertson bathroom' },
      { src: '2409-hot-robertson.jpg', alt: 'Robertson tent with hot tub on the deck' },
      { src: '2602-robertson-buck-tents-side.webp', alt: 'Robertson side veranda detail' },
      { src: '2409-inside-veiw-robertson.jpg', alt: 'Robertson interior showing roof structure and timber floor' },
      { src: '2602-stort-robertson.webp', alt: 'Outdoor shower beside a Robertson tent' },
    ],
    body: [
      {
        paragraphs: [
          'The Robertson is ideal for a romantic glamping getaway: comfortable, luxurious and simple in design, with ample space for a bathroom and kitchenette.',
          'Flexible layouts let you divide the tent into a private bathroom with a freestanding bath, a functional kitchenette with a bar or eating nook, and a comfortable bedroom with living area — separated by canvas zip doors, curtains or sliding panels. Inside, the centre section measures 4.5 × 4.5 m, with 2.25 × 4.5 m on each side.',
          'The 4.5 metre glass folding doors create a seamless transition between indoors and outdoors, opening onto a covered area of 4.5 × 2.25 m. Canvas and mesh zip doors on the front and sides invite light and views in; close the mesh to keep mosquitoes and moths out while the air still moves. The back wall has four large canvas and mesh windows.',
        ],
      },
      {
        heading: 'Open-concept living',
        paragraphs: [
          'What sets this design apart is its commitment to open-concept living. Large openings let the serenity of the outdoors flow into the interior. There is even enough space for an extra sleeper couch, making it a versatile retreat.',
          'Imagine the possibilities: expand the deck for a braai area and a wood-fired hot tub, add a hammock, and let the stress melt away.',
        ],
      },
    ],
    video: { id: 'OFMr7p9_z08', title: 'Robertson safari tent walkthrough', poster: '2509-play-vid-robertson.webp' },
    hotTubNote: 'Make the Robertson unforgettable with a private wood-fired hot tub on the deck.',
    price: { base: 213125, roofWalls: 178000, liner: 32400 },
  },
  {
    slug: 'montagu-safari-tent',
    name: 'Montagu',
    fullName: 'Montagu Safari Tent',
    group: 'family',
    tagline: 'Two en-suite bedrooms around an open-plan family living space.',
    summary:
      'A 14 m family suite where memories get made: master suite, second bedroom, kitchen island, lounge and covered veranda.',
    footprint: '4.5 × 14 m',
    dims: [
      { label: 'Overall', value: '4.5 × 14 m' },
      { label: '2 en-suite bedrooms', value: '4 × 4.5 m each' },
      { label: 'Living area', value: '4 × 4.5 m' },
      { label: 'Veranda', value: '2 × 4.5 m' },
    ],
    idealUse: 'Family suite · Long-stay suite · Café',
    capacity: '2 – 8 guests',
    setup: '4 days',
    hero: '2603-montagu-buck-tents-a7.webp',
    heroAlt: 'Montagu family safari tent on a raised deck with mountain backdrop',
    card: '2504-montagu-glamping-tent.webp',
    plans: [
      { src: '2511-montagu-3d-plan.webp', alt: 'Montagu furnished floor plan with two en-suite bedrooms' },
      { src: '2502-montagu-plan.webp', alt: 'Montagu layout with hot tub deck' },
      { src: '2511-montagu-plan.webp', alt: 'Montagu dimensioned plan, 4.5 × 14 m' },
      { src: '2312-ehl34ij.jpeg', alt: 'Montagu front and rear elevations' },
    ],
    gallery: [
      { src: '2603-montagu-buck-tents-a1.webp', alt: 'Montagu deck with loungers facing the mountains' },
      { src: '2603-montagu-buck-tents-a2.webp', alt: 'Montagu dining area with chandelier' },
      { src: '2603-montagu-buck-tents-a3.webp', alt: 'Montagu master suite with freestanding bath' },
      { src: '2603-montagu-buck-tents-a4.webp', alt: 'Montagu second bedroom' },
      { src: '2603-montagu-buck-tents-a5.webp', alt: 'Montagu veranda with planters' },
      { src: '2603-montagu-buck-tents-a6.webp', alt: 'Montagu open-plan living and dining' },
      { src: '2312-wu4zmtq.jpeg', alt: 'Montagu tent on stilts above grassland' },
      { src: '2312-4idstvi.jpeg', alt: 'Montagu bedroom with rolled-up canvas window' },
      { src: '2312-rkuonns.jpeg', alt: 'Montagu side veranda walkway' },
    ],
    body: [
      {
        paragraphs: [
          'The Montagu is more than a glamping unit; it is a place where families create lasting memories and connect with the beauty of nature.',
        ],
      },
      {
        heading: 'Master suite',
        paragraphs: [
          'Designed as a private haven, the master suite takes a luxurious double bed, with an adjoining open-plan en-suite featuring a freestanding bath and a discreetly enclosed WC. Replace a standard wall panel with bifold glass doors and the suite opens directly onto an intimate private deck — complete with an al-fresco shower.',
        ],
      },
      {
        heading: 'Second bedroom',
        paragraphs: [
          'The second bedroom accommodates either a double bed or two singles. Its private en-suite has a basin, toilet and enclosed shower, and sliding glass doors can replace a wall panel to connect it straight to an outdoor deck.',
        ],
      },
      {
        heading: 'Open-plan living and dining',
        paragraphs: [
          'The generous open-plan living area is the social heart of the tent. The kitchenette is compact and highly functional — sink, gas stove and integrated refrigerator — anchored by a kitchen island with bar stools for quick breakfasts and afternoon snacks. Beyond it there is room for a comfortable sofa and coffee table: the setup for unwinding, game nights and holiday celebrations.',
        ],
      },
      {
        heading: 'Veranda',
        paragraphs: [
          'A 2 metre covered veranda expands the living space for al-fresco dining. Add a traditional snorkel hot tub on the deck for starlit soaks, and a dedicated barbecue area so that every meal becomes an event.',
        ],
      },
    ],
    video: { id: 'yUowOhs8Akc', title: 'Montagu safari tent walkthrough', poster: '2603-montagu-buck-tents-a1.webp' },
    price: { base: 218192, roofWalls: 202104, liner: 48000 },
  },
  {
    slug: 'brandwag-safari-tent',
    name: 'Brandwag',
    fullName: 'Brandwag Safari Tent',
    group: 'family',
    tagline: 'Symmetrical privacy: two lavish suites, one grand central lounge.',
    summary:
      'Two en-suite bedrooms on opposite sides of a 5 × 5 m lounge that opens completely to a covered veranda.',
    footprint: '5 × 11 m',
    dims: [
      { label: 'Overall', value: '5 × 11 m' },
      { label: '2 en-suite bedrooms', value: '3 × 5 m each' },
      { label: 'Living area', value: '5 × 5 m' },
      { label: 'Veranda', value: '3 × 5 m' },
    ],
    idealUse: 'Two couples · Family suite',
    capacity: '2 couples or a family',
    hero: '2605-brandwag-glamping-open-buck-tents.webp',
    heroAlt: 'Brandwag safari tent with open lounge on the savannah at dusk',
    card: '2605-brandwag-glamping-day-tents-buck-tents.webp',
    plans: [{ src: '2605-brandwag-glamping-plan-buck-tents.webp', alt: 'Brandwag furnished floor plan with two en-suite bedrooms' }],
    gallery: [
      { src: '2605-brandwag-glamping-star-tents-buck-tents.webp', alt: 'Brandwag tent lit at night under the Milky Way' },
      { src: '2605-brandwag-glamping-day-tents-buck-tents.webp', alt: 'Brandwag tent on a timber deck with hot tub' },
      { src: '2605-brandwag-glamping-top-buck-tents.webp', alt: 'Aerial view of the Brandwag roof and deck' },
      { src: '2605-brandwag-glamping-open-buck-tents.webp', alt: 'Brandwag lounge opened to the veranda' },
    ],
    body: [
      {
        paragraphs: [
          'Perfectly tailored for families or pairs of couples seeking a shared yet private escape, the Brandwag is a masterpiece of architectural harmony.',
          'Its symmetrical design places two lavish en-suite bedrooms on opposite sides of a vast, centrally located lounge, giving a flawless balance of secluded privacy and shared connection. The living space opens completely to a covered veranda, merging sophisticated indoor comfort with an immersive, open-air wilderness experience.',
        ],
      },
    ],
  },
  {
    slug: 'wildernis-safari-tent',
    name: 'Wildernis',
    fullName: 'Wildernis Safari Tent',
    group: 'family',
    tagline: 'A sanctuary of style for three couples or a family.',
    summary:
      'Our largest lodge tent. Choose three en-suite bedrooms, or two bedrooms framing a grand 8 × 5 m living space.',
    footprint: '5 × 11 m + 2 wings',
    dims: [
      { label: 'Overall', value: '5 × 11 m, plus two 5 × 3 m wings' },
      { label: 'Option A', value: '3 en-suite bedrooms (3 × 5 m), 5 × 5 m living' },
      { label: 'Option B', value: '2 en-suite bedrooms (3 × 5 m), 8 × 5 m living' },
      { label: 'Veranda', value: '3 × 5 m' },
    ],
    idealUse: 'Family suite · Long-stay suite · Small restaurant',
    capacity: '2 – 10 guests',
    setup: '4 days',
    hero: '2603-wildernis-view.webp',
    heroAlt: 'Wildernis safari tent on the plains at sunset',
    card: '2602-wildernis-our-t.webp',
    plans: [
      { src: '2511-wildernis-2-bed-buck-tents.webp', alt: 'Wildernis two-bedroom furnished floor plan' },
      { src: '2603-wildernis-african-plan.webp', alt: 'Wildernis African-styled floor plan' },
      { src: '2603-wildernis-t.webp', alt: 'Wildernis T-layout floor plan' },
    ],
    gallery: [
      { src: '2603-w-top-landscape.webp', alt: 'Aerial view of a Wildernis tent in the veld' },
      { src: '2603-wildernis-int-collonial.webp', alt: 'Wildernis colonial-style living area and kitchen' },
      { src: '2603-w-side.webp', alt: 'Wildernis tent from the side with deck and ramp' },
      { src: '2603-wildernis-hottub.webp', alt: 'Wildernis tent from above with fire pit and hot tub' },
      { src: '2603-wildernis-african-back.webp', alt: 'Wildernis tent seen from the rear on open savannah' },
      { src: '2401-k7w8jmj.jpeg', alt: 'Wildernis lodge tent reflected in a river' },
      { src: '2401-ccccidcqo6.jpeg', alt: 'Wildernis lodge tent reached by a timber boardwalk' },
    ],
    body: [
      {
        paragraphs: [
          'Where comfort meets the untamed heart of nature, the Wildernis is a triumph of canvas architecture, designed for the discerning traveller who refuses to compromise on style. This is more than glamping; it is a seamless extension of sophisticated living into the great outdoors.',
        ],
      },
      {
        heading: 'Thoughtful spatial design',
        bullets: [
          'Grand-scale living — the generous 8 × 5 m open-plan design, where kitchen and lounge converge into a spectacular gathering space, framed by private en-suite sleeping quarters on either side.',
          'Intimate configuration — the flexible three-room layout, with a cosy yet airy 5 × 5 m central living area scaled for relaxed evenings.',
        ],
      },
      {
        heading: 'Seamless indoor-outdoor flow',
        paragraphs: [
          'The signature of the Wildernis is its connection to the surrounding landscape. The entire living space opens onto a covered veranda, dissolving the boundary between the interior and the outdoors and creating an immersive, yet sheltered, sanctuary.',
        ],
      },
    ],
    hotTubNote: 'Elevate the getaway with the soothing warmth of a hot tub, nestled beside your Wildernis.',
  },
  {
    slug: 'outeniqua-safari-tent',
    name: 'Outeniqua',
    fullName: 'Outeniqua Safari Tent',
    group: 'venue',
    tagline: 'The venue tent: restaurant, spa, bar, reception or lounge.',
    summary:
      'A robust 5 × 11 m framework that scales to any commercial interior — a balance of durability and contemporary style.',
    footprint: '5 × 11 m',
    dims: [{ label: 'Tent walls', value: '5 × 11 m' }],
    idealUse: 'Restaurant · Reception · Lounge · Spa · Bar',
    hero: '2502-outdoor.webp',
    heroAlt: 'Outeniqua venue tent with dining deck above the ocean at dusk',
    card: '2504-outeniqua-glamping-tent.webp',
    plans: [
      { src: '2605-outiniqua-plan-buck-tents.webp', alt: 'Outeniqua restaurant floor plan' },
      { src: '2511-outeniqua-plan.webp', alt: 'Outeniqua dimensioned plan, 5 × 11 m' },
    ],
    gallery: [
      { src: '2502-outdoor2.webp', alt: 'Loungers on the Outeniqua deck at sunset' },
      { src: '2502-aindoor-2.webp', alt: 'Outeniqua lounge interior with striped sofas' },
      { src: '2603-roof.webp', alt: 'Outeniqua double roof seen from above' },
      { src: '2502-aindoor-3.webp', alt: 'Outeniqua restaurant kitchen and bar counter' },
      { src: '2605-outeniqua-bar-buck-tents.webp', alt: 'Outeniqua bar tent beside a river' },
      { src: '2603-outeniqua-buck-tents-restaurant-3.webp', alt: 'Outeniqua restaurant tent with guests dining on the deck' },
      { src: '2603-outeniqua-spa.webp', alt: 'Outeniqua spa tent entrance with gardens' },
      { src: '2404-buck-tents-outeniqua-side.jpg', alt: 'Outeniqua tent above the beach' },
    ],
    body: [
      {
        paragraphs: [
          'The Outeniqua framework redefines spatial flexibility, offering a robust yet architectural solution for dynamic commercial interiors. Its adaptable footprint scales to meet diverse operational needs — functioning beautifully as an immersive spa retreat, a high-capacity restaurant and kitchen, a busy bar, or a fluid recreational space.',
          'Expand the deck to create a dedicated viewing area for comfortable relaxation, and add a fire pit for warmth and a focal point for social gatherings, extending the enjoyment of the outdoors well into cool evenings.',
        ],
      },
    ],
    video: { id: 'PIbvNN463Io', title: 'Outeniqua safari tent walkthrough', poster: '2502-outdoor2.webp' },
    price: { base: 150000, roofWalls: 189000, liner: 38400 },
  },
  {
    slug: 'loerie-diy-safari-tent',
    name: 'Loerie DIY',
    fullName: 'Loerie DIY Safari Tent',
    group: 'compact',
    tagline: 'A compact glamping tent you can assemble yourself.',
    summary:
      'Sturdy, full standing height and simple to put up. A bedroom for two with space for an en-suite bathroom behind.',
    footprint: '2.9 × 8 m',
    dims: [
      { label: 'Tent walls', value: '2.9 × 8 m' },
      { label: 'Bedroom', value: '4 × 2.9 m' },
      { label: 'En-suite / flex room', value: '2 × 2.9 m' },
      { label: 'Awning', value: '2 × 2.9 m' },
      { label: 'Deck (recommended minimum)', value: '3.2 × 8.3 m' },
    ],
    idealUse: 'Couples getaway · Overflow accommodation',
    capacity: '1 – 2 guests, or more',
    hero: '2504-loerie-diy-glamping-tent.webp',
    heroAlt: 'Loerie DIY safari tent on a deck in a garden',
    card: '2504-loerie-diy-glamping-tent.webp',
    plans: [
      { src: '2411-web-plan-3d.webp', alt: 'Loerie DIY 3D frame and canvas drawing' },
      { src: '2411-plan-flat.webp', alt: 'Loerie DIY floor plan' },
    ],
    gallery: [
      { src: '2411-stand-web.webp', alt: 'Standing height inside the Loerie DIY tent' },
      { src: '2411-1-web-ready.webp', alt: 'Loerie DIY tent exterior in a garden' },
      { src: '2411-8-web.webp', alt: 'Loerie DIY bedroom with rolled-up windows' },
      { src: '2411-9-web.webp', alt: 'Loerie DIY bedroom detail' },
      { src: '2411-3-web.webp', alt: 'Loerie DIY en-suite bathroom area' },
      { src: '2504-loerie-glamping-diy-1.webp', alt: 'Assembling the Loerie DIY tent, step one' },
      { src: '2504-loerie-glamping-diy-2.webp', alt: 'Assembling the Loerie DIY tent, canvas fitting' },
      { src: '2504-loerie-glamping-diy-a.webp', alt: 'Loerie DIY frame assembled on a deck' },
    ],
    body: [
      {
        paragraphs: [
          'The Loerie is a compact glamping tent for one or two guests — or more. It is ideal for a romantic couples getaway, with extra room for an en-suite bathroom, and if you need more accommodation for large groups it can be used in combination with one of our bigger tents. It is sturdy, has an ideal standing height, and is simple to assemble yourself.',
          'Inside, the bedroom measures 4 × 2.9 m with a further 2 × 2.9 m at the back. That rear space is designed as an en-suite bathroom, but can equally serve as a kitchen, or take children’s bunk beds or two single beds. The back door gives you the option of adding a romantic outdoor bathing area.',
          'The canvas and mesh zip door at the front and the spacious windows invite natural light and views in. Roll them aside for a seamless connection to the outdoors, or close the mesh to keep mosquitoes and moths out while the air still flows.',
        ],
      },
    ],
    specs: [
      { label: 'Canvas', value: '400gsm ripstop canvas — waterproof, UV, fungal, tear and rip resistant, no shadows. Two-tone Sand and Howard; other colours on request.' },
      { label: 'Ground sheet', value: '500gsm heavy-duty PVC, beige. A base sleeve can be added to fasten the walls to a timber deck with flat bar or tube.' },
      { label: 'Frame', value: 'Double-coated steel, anchored to a timber deck with screws.' },
      { label: 'Second roof', value: 'Fitted fly sheet in 400gsm ripstop canvas, two-tone Sand and Howard.' },
      { label: 'Shade net', value: '90% UV block, charcoal. Protects the canvas and keeps the interior cooler by day and warmer at night.' },
      { label: 'Windows', value: 'Six windows with outside storm flaps, inner closure and 70gsm coated polyester mesh.' },
      { label: 'Doors', value: 'Front and back T-doors, each with a mesh inner door. The back door leads to an outdoor shower area.' },
      { label: 'Inner divider', value: '400gsm ripstop canvas with zip.' },
      { label: 'Zips', value: 'No. 10 YKK nylon chain.' },
      { label: 'Bag', value: 'PVC with zip closure and carry straps.' },
    ],
  },
  {
    slug: 'eagle-bow-tent',
    name: 'Eagle Bow',
    fullName: 'Eagle Bow Tent',
    group: 'compact',
    tagline: 'Built for today, passed down for generations.',
    summary:
      'A 3 × 3 m ripstop canvas bow tent with a 2 m veranda fly. Sleeps five, packs into a family car, and lasts a lifetime.',
    footprint: '3 × 3 m',
    dims: [
      { label: 'Interior', value: '3 × 3 m' },
      { label: 'Veranda fly', value: '2 m' },
      { label: 'Windows', value: '3 × (150 × 110 cm)' },
      { label: 'Packed tent', value: '72 × 37 × 40 cm, 24 kg' },
      { label: 'Packed frame', value: '124 × 16 × 10 cm, 9 kg' },
      { label: 'Total weight', value: '33 kg' },
    ],
    idealUse: 'Family camping · Overlanding',
    capacity: 'Sleeps 5',
    hero: '2602-eagle-bow-buck-tents.webp',
    heroAlt: 'Couple camping beside an Eagle Bow canvas tent at a river',
    card: '2602-leopard-w.webp',
    plans: [{ src: '2510-buck-tents-eagle-bow-tent.webp', alt: 'Eagle Bow tent feature overview' }],
    gallery: [
      { src: '2510-buck-tents-eagle-bow-tent-2.webp', alt: 'Eagle Bow tent with veranda fly' },
      { src: '2510-buck-tents-eagle-bow-tent-3.webp', alt: 'Eagle Bow tent with door open and camp chair' },
      { src: '2510-buck-tents-eagle-bow-tent-a1.webp', alt: 'Lockable zips and electrical cable opening' },
      { src: '2510-buck-tents-eagle-bow-tent-a2.webp', alt: 'Mesh windows, storm flaps and storage pockets' },
      { src: '2510-buck-tents-eagle-bow-tent-a3.webp', alt: 'Built-in light hook and internal heat vent' },
      { src: '2602-buck-tents-eagle-bow-tent-1.webp', alt: 'Eagle Bow tent pitched below mountain cliffs' },
    ],
    body: [
      {
        paragraphs: [
          'At Buck Tents we believe a great tent should not just last a few seasons — it should last a lifetime. The Eagle Bow reflects our obsession with superior materials and old-school craftsmanship: rugged, reliable shelter for your adventures today, with construction that stays just as tough decades from now.',
          'Today it is your sanctuary in the wild. Tomorrow it is the tent you hand to your child for their first solo trip. One day it is the same canvas your grandchildren sleep under.',
        ],
      },
      {
        heading: 'What you get',
        bullets: [
          'Spacious 3 × 3 m interior — room to stand, move and store your gear, and to sleep a party of five.',
          'Double door — a canvas D-door with zip and velcro base, plus a 170gsm mesh inner door with lockable zip.',
          'Fly sheet with 2 m veranda — a ripstop canvas skullcap that covers exposed seams and keeps the tent cool.',
          'Three large windows with interior closures, exterior storm flaps and insect mesh.',
          'Internal air and heat vent with interior closure.',
          'Storage pockets under each side window (18 × 90 cm), a built-in light hook, and a lockable electrical cable opening.',
          'Multiple anchoring points, with quick, hassle-free setup and takedown.',
          'Packs small enough to fit into any regular family car.',
        ],
      },
    ],
    specs: [
      { label: 'Tent', value: '320gsm ripstop canvas — UV, mildew and rot resistant.' },
      { label: 'Ground sheet', value: '500gsm heavy-duty PVC, bucket style to keep the tent completely sealed.' },
      { label: 'Frame', value: 'Electroplated high-tensile spring steel.' },
      { label: 'Zips', value: 'YKK heavy-duty.' },
      { label: 'Carry bag', value: 'PVC with zip closure and carry straps, 125 × 30 × 30 cm.' },
    ],
    price: { flat: 8280, note: 'Including VAT. Courier not included.' },
  },
];

export const getTent = (slug: string) => tents.find((t) => t.slug === slug)!;

export const materials = [
  { key: 'quality', label: 'Superior quality' },
  { key: 'fade', label: 'Fade resistant' },
  { key: 'rot', label: 'Anti-rot & fungal' },
  { key: 'tear', label: 'Tear & rip resistant' },
  { key: 'water', label: 'Waterproof' },
  { key: 'shadow', label: 'No shadows' },
  { key: 'uv', label: 'UV resistant' },
];

export const techSpecs = [
  { label: 'Roof structure', value: '100 mm cylindrical CCA-treated poles, SABS approved.' },
  { label: 'Steel', value: 'All steel components galvanised / double coated.' },
  { label: 'Fasteners', value: 'Detachable fasteners in stainless or high-tensile steel.' },
  { label: 'First roof', value: '500gsm ripstop canvas — waterproof, UV, fungal, tear and rip resistant.' },
  { label: 'Second roof', value: '93% UV-block Z23 shade net. Keeps the interior cool by day and warm at night.' },
  { label: 'Soft walls', value: '500gsm ripstop canvas — waterproof, UV, fungal, tear and rip resistant, no shadows.' },
  { label: 'Window mesh', value: '170gsm coated polyester. Allows airflow; keeps out mosquitoes, flies and larger insects.' },
  { label: 'Thread', value: 'No. 20 ACA Serafil, bonded and treated.' },
  { label: 'Zips', value: 'No. 10 YKK nylon chain.' },
  { label: 'Base', value: 'Secured to a solid base — a timber platform or concrete slab. All timber is CCA treated and SABS approved.' },
];

export const process = [
  { title: 'Discovery & vision', text: 'We dive deep into your goals, land and target guest experience to define a concept that is uniquely yours.' },
  { title: 'Site analysis & strategy', text: 'We assess terrain, climate and layout so your tents are positioned for maximum views, durability and guest appeal.' },
  { title: 'Concept & 3D design', text: 'Receive detailed 3D renders and layouts that bring your glamping vision to life — before a single material is cut.' },
  { title: 'Precision engineering', text: 'From structural integrity to material selection, every component is designed for strength, longevity and luxury.' },
  { title: 'Expert craftsmanship', text: 'Your tent is built by experienced artisans using premium materials, with strict quality control at every stage.' },
  { title: 'Delivery, installation & launch', text: 'We handle logistics and guide installation, so your project launches smoothly, on time and guest-ready.' },
];
