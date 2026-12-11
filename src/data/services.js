import heroMandap from '../assets/images/hero-wedding-mandap.webp';
import weddingReception from '../assets/images/wedding-reception.webp';
import birthdayPastel from '../assets/images/birthday-pastel-first.webp';
import birthdayJungle from '../assets/images/birthday-jungle-theme.webp';
import corporateStage from '../assets/images/corporate-gala-stage.webp';
import floralEntrance from '../assets/images/floral-wedding-entrance.webp';
import luxuryTable from '../assets/images/luxury-table-decor.webp';
import babyShower from '../assets/images/baby-shower-pastel.webp';
import gardenWedding from '../assets/images/outdoor-garden-wedding.webp';
import anniversaryParty from '../assets/images/anniversary-private-party.webp';

export const SERVICES = [
  {
    id: 'weddings',
    title: 'Weddings',
    shortDesc: 'Grand mandaps, floral entrances & full-service wedding production.',
    description:
      'From intimate garden pheras to opulent ballroom receptions, we design and execute every wedding ritual with bespoke floral architecture, warm ambient lighting, and seamless hospitality.',
    highlights: [
      'Custom Mandap & Reception Stage Design',
      'Floral Walkways & Chandelier Installations',
      'End-to-End Vendor & Timeline Management',
    ],
    image: heroMandap,
    secondaryImage: gardenWedding,
    categoryFilter: 'Weddings',
  },
  {
    id: 'themed-birthdays',
    title: 'Themed Birthdays',
    shortDesc: 'Storybook backdrops, balloon artistry & joyful milestone celebrations.',
    description:
      'Whether it is a pastel first birthday or an adventurous jungle safari, we craft custom-built backdrops, organic balloon arches, and interactive party zones that delight guests of all ages.',
    highlights: [
      'Bespoke 3D Backdrops & Custom Props',
      'Organic Balloon Garlands & Dessert Plinths',
      'Kids & Milestone Birthday Styling',
    ],
    image: birthdayPastel,
    secondaryImage: birthdayJungle,
    categoryFilter: 'Birthdays',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    shortDesc: 'Sleek conference stages, gala dinners & brand launch experiences.',
    description:
      'Elevate your brand presence with precision-engineered corporate stages, curved LED backdrops, synchronized lighting, and refined banquet hospitality tailored to executive audiences.',
    highlights: [
      'LED Stage & Audio-Visual Production',
      'Annual Galas, Awards & Product Launches',
      'Branded Environments & Guest Logistics',
    ],
    image: corporateStage,
    secondaryImage: luxuryTable,
    categoryFilter: 'Corporate',
  },
  {
    id: 'event-decor',
    title: 'Event Décor',
    shortDesc: 'Curated tablescapes, floral sculptures & luxury lighting design.',
    description:
      'Our in-house design studio transforms any venue using fresh botanicals, crystal glassware, candlelit tablescapes, and architectural draping tailored to your colour palette.',
    highlights: [
      'Luxury Banquet Tablescapes & Florals',
      'Fairy-Light Canopies & Warm Uplighting',
      'Custom Lounge Furniture & Entrance Arches',
    ],
    image: luxuryTable,
    secondaryImage: floralEntrance,
    categoryFilter: 'Floral Décor',
  },
  {
    id: 'private-parties',
    title: 'Private Parties',
    shortDesc: 'Intimate anniversaries, baby showers & bespoke soirée styling.',
    description:
      'Celebrate life’s personal milestones in style. From sunlit pastel baby showers to candlelit anniversary courtyards, we create warm, inviting spaces for unforgettable gatherings.',
    highlights: [
      'Anniversaries, Engagements & Cocktail Soirées',
      'Pastel Baby Showers & Naming Ceremonies',
      'Intimate Courtyard & Home Transformations',
    ],
    image: anniversaryParty,
    secondaryImage: babyShower,
    categoryFilter: 'Private Parties',
  },
  {
    id: 'and-much-more',
    title: 'And Much More',
    shortDesc: 'Destination celebrations, festive galas & custom experiential concepts.',
    description:
      'Have a unique celebration in mind? Our creative team loves bringing original concepts to life—from destination weekend weddings to cultural galas and custom pop-up experiences.',
    highlights: [
      'Bespoke Concept & Moodboard Creation',
      'Multi-Day Destination Event Coordination',
      'Full Turnkey Design, Décor & Execution',
    ],
    image: weddingReception,
    secondaryImage: floralEntrance,
    categoryFilter: 'All',
  },
];
