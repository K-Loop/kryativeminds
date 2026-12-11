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

export const HERO_SLIDES = [
  {
    id: 'mandap',
    src: heroMandap,
    image: heroMandap,
    alt: 'Luxury Indian wedding mandap with circular ivory floral arch, warm golden chandeliers, and plush stage seating',
    caption: 'Royal Mandap Styling',
    label: 'Royal Mandap Styling',
  },
  {
    id: 'reception',
    src: weddingReception,
    image: weddingReception,
    alt: 'Opulent wedding reception hall with floral entrance archway, crystal chandeliers, and candlelit tables',
    caption: 'Grand Reception Décor',
    label: 'Grand Reception Décor',
  },
  {
    id: 'garden',
    src: gardenWedding,
    image: gardenWedding,
    alt: 'Golden-hour outdoor garden wedding pergola draped in ivory chiffon and cascading florals',
    caption: 'Outdoor Garden Weddings',
    label: 'Outdoor Garden Weddings',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Weddings',
  'Birthdays',
  'Corporate',
  'Baby Showers',
  'Floral Décor',
  'Private Parties',
];

export const GALLERY_ITEMS = [
  {
    id: 'floral-walkway',
    title: 'Golden Floral Wedding Walkway',
    category: 'Weddings',
    subtitle: 'Lush rose archway with crystal lanterns & candlelit aisle',
    image: floralEntrance,
    alt: 'Elegant floral wedding entrance walkway with white roses, hanging crystal lanterns, and glowing pillar candles',
    featuredOrder: 1,
    gridClass: 'md:col-span-2 lg:col-span-4 lg:row-span-2',
  },
  {
    id: 'pastel-first-birthday',
    title: 'Pastel Blush First Birthday',
    category: 'Birthdays',
    subtitle: 'Organic balloon garlands, custom arched backdrop & plush props',
    image: birthdayPastel,
    alt: 'Pastel pink first birthday celebration with organic balloon arches, glowing neon backdrop, and teddy bear props',
    featuredOrder: 2,
    gridClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'garden-wedding',
    title: 'Golden Hour Garden Mandap',
    category: 'Floral Décor',
    subtitle: 'Outdoor wooden pergola draped in ivory chiffon & blush florals',
    image: gardenWedding,
    alt: 'Premium outdoor garden wedding setup at golden hour with floral pergola and fairy lights',
    featuredOrder: 3,
    gridClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'corporate-gala',
    title: 'Executive Corporate Gala Stage',
    category: 'Corporate',
    subtitle: 'Curved LED backdrop with warm gold geometric lighting',
    image: corporateStage,
    alt: 'Premium corporate event stage with wide curved LED screen, warm gold spotlights, and banquet seating',
    featuredOrder: 4,
    gridClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'jungle-birthday',
    title: 'Safari Jungle Birthday Party',
    category: 'Birthdays',
    subtitle: 'Tropical foliage, sage & gold balloons with illustrated animals',
    image: birthdayJungle,
    alt: 'Jungle-themed children birthday party with tropical leaves, balloon garlands, and illustrated safari animals',
    featuredOrder: 5,
    gridClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'wedding-reception',
    title: 'Grand Crystal Reception Hall',
    category: 'Weddings',
    subtitle: 'Floral entrance archway, chandeliers & mirrored aisle',
    image: weddingReception,
    alt: 'Luxury wedding reception hall with floral entrance archway, crystal chandeliers, and warm golden lighting',
    featuredOrder: 6,
    gridClass: 'md:col-span-2 lg:col-span-5',
  },
  {
    id: 'baby-shower',
    title: 'Pastel Oh Baby Celebration',
    category: 'Baby Showers',
    subtitle: 'Sunlit arched backdrop with peach, sage & champagne balloons',
    image: babyShower,
    alt: 'Elegant pastel baby shower celebration with balloon garlands and custom Oh Baby backdrop',
    featuredOrder: 7,
    gridClass: 'md:col-span-1 lg:col-span-3',
  },
  {
    id: 'anniversary-party',
    title: 'Candlelit Courtyard Soirée',
    category: 'Private Parties',
    subtitle: 'Fairy-light canopy, velvet lounge seating & gold orchid arch',
    image: anniversaryParty,
    alt: 'Luxury evening anniversary and private cocktail party decoration with fairy light canopy and velvet seating',
    featuredOrder: 8,
    gridClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'luxury-mandap',
    title: 'Royal Floral Mandap Stage',
    category: 'Weddings',
    subtitle: 'Circular ivory rose arch with cascading fairy lights',
    image: heroMandap,
    alt: 'Luxury Indian wedding mandap with circular floral arch, tufted sofa, and warm golden chandeliers',
    featuredOrder: 9,
    gridClass: 'md:col-span-1 lg:col-span-6',
  },
  {
    id: 'table-decor',
    title: 'Botanical Candlelit Tablescape',
    category: 'Floral Décor',
    subtitle: 'White hydrangeas, gold taper candles & crystal tableware',
    image: luxuryTable,
    alt: 'Luxury banquet table decoration with white hydrangeas, gold taper candles, and crystal glassware',
    featuredOrder: 10,
    gridClass: 'md:col-span-1 lg:col-span-6',
  },
];
