/**
 * Curated visitor experiences across Jimma City and Jimma Zone.
 * EXPERIENCES powers the Homepage; ALL_EXPERIENCES powers /experiences.
 */
export const EXPERIENCES = [
  {
    id: 'coffee-tourism',
    title: 'Follow the coffee',
    description:
      'Follow the journey of southwestern Ethiopian coffee from shaded hillside gardens to traditional clay-pot roasting and freshly brewed buna.',
    image: '/images/coffee-ceremony-jebena.jpg',
    alt: 'Traditional Ethiopian clay jebena coffee pot and porcelain cups during a coffee ceremony',
    to: '/experiences',
    featured: true,
    relatedSlugs: ['jimma-coffee-landscapes', 'choche-coffee-heritage', 'coffee-pot-monument'],
  },
  {
    id: 'cultural-experiences',
    title: 'Spend time with Oromo culture',
    description:
      'Engage with living Oromo heritage through community hospitality, handwoven cotton textiles, storytelling, and seasonal celebrations.',
    image: '/images/oromo-culture.jpg',
    alt: 'Traditional handwoven Oromo cultural garments and woven baskets in Jimma',
    to: '/culture',
    featured: true,
    relatedSlugs: ['galma-shanan-gibe', 'jimma-central-market', 'jimma-museum'],
  },
  {
    id: 'historical-exploration',
    title: 'Walk through royal Jimma',
    description:
      'Walk the grounds of Abba Jifar Palace and examine preserved woodwork and regional heirlooms at the Jimma Museum.',
    image: '/images/abba-jifar-architecture.jpg',
    alt: 'Architectural facade of King Abba Jifar Palace in Jimma, Ethiopia',
    to: '/destinations/abba-jifar-palace',
    featured: false,
    relatedSlugs: ['abba-jifar-palace', 'jimma-museum'],
  },
  {
    id: 'nature-sightseeing',
    title: 'Get out into the hills',
    description:
      'Explore Jimma’s evergreen hills, botanical greenery, and the calm waters of Lake Boye along the Awetu river valley.',
    image: '/images/lake-boye.jpg',
    alt: 'Still water and reeds at Lake Boye near Jimma',
    to: '/destinations/lake-boye',
    featured: false,
    relatedSlugs: ['lake-boye', 'belete-gera-forest', 'dungee-lake-dedo'],
  },
  {
    id: 'local-food-traditions',
    title: 'Eat from a shared plate',
    description:
      'Experience regional Oromo and Ethiopian culinary traditions centered on communal meals, fresh dairy, local grains, and spiced stews.',
    image: '/images/jimma-highlands-farming.jpg',
    alt: 'Farmers tending fertile green agricultural fields in the Jimma highlands',
    to: '/culture',
    featured: false,
    relatedSlugs: ['jimma-central-market', 'galma-shanan-gibe'],
  },
  {
    id: 'community-experiences',
    title: 'Meet makers and traders',
    description:
      'Meet local craftspeople and traders across Jimma’s open markets, discovering natural woodcraft, woven goods, and warm daily encounters.',
    image: '/images/jimma-market-craft.jpg',
    alt: 'A boy selling traditional toothbrush sticks in Jimma',
    to: '/destinations/jimma-central-market',
    featured: false,
    relatedSlugs: ['jimma-central-market', 'jimma-creative-hub'],
  },
]

export const ALL_EXPERIENCES = [
  {
    id: 'coffee-farm-experiences',
    title: 'Walk a coffee farm',
    category: 'Coffee',
    image: '/images/jimma-coffee-farm.jpg',
    alt: 'Ripe red coffee cherries on shaded trees in Jimma highlands',
    description:
      'Visit smallholder shade-grown coffee plots across Manna, Gomma, and Choche to learn how native canopy supports Coffea arabica.',
    relatedSlugs: ['jimma-coffee-landscapes', 'choche-coffee-heritage'],
  },
  {
    id: 'traditional-coffee-ceremonies',
    title: 'Join a coffee ceremony',
    category: 'Coffee and culture',
    image: '/images/coffee-ceremony-jebena.jpg',
    alt: 'Ethiopian clay jebena pot and coffee cups',
    description:
      'Experience the unhurried ritual of washing, roasting green beans over charcoal, grinding, and sharing three rounds of freshly brewed buna.',
    relatedSlugs: ['galma-shanan-gibe', 'coffee-pot-monument'],
  },
  {
    id: 'historical-exploration-full',
    title: 'Visit the palace and museum',
    category: 'Heritage',
    image: '/images/abba-jifar-palace.jpg',
    alt: 'Abba Jifar Palace in Jiren, Jimma',
    description:
      'Discover the legacy of the five Gibe monarchies (Shanan Gibe) from Abba Jifar Palace on Jiren Hill to the galleries of Jimma Museum.',
    relatedSlugs: ['abba-jifar-palace', 'jimma-museum'],
  },
  {
    id: 'waterfall-exploration',
    title: 'Find the waterfalls',
    category: 'Nature',
    image: null,
    alt: 'Waterfalls across Seka Chekorsa, Gomma, Dedo, Manna, and Sokoru',
    description:
      'Venture beyond the city toward cascades in Seka Chekorsa, Kolombo and Doggajja in Gomma, Dedo’s highland falls, and Sokoru’s Gibe Waterfall.',
    relatedSlugs: ['seka-waterfalls', 'gomma-waterfalls-caves', 'dungee-lake-dedo', 'sokoru-gibe-kecho'],
  },
  {
    id: 'forest-experiences',
    title: 'Hike the Belete-Gera forest',
    category: 'Nature',
    image: '/images/jimma-hero-landscape.jpg',
    alt: 'Forested green hills in the highlands around Jimma',
    description:
      'Explore parts of the Belete-Gera Forest Priority Area—home to towering indigenous trees, wild coffee understory, woodland birds, and forest honey.',
    relatedSlugs: ['belete-gera-forest', 'gera-natural-wonders'],
  },
  {
    id: 'oromo-cultural-experiences',
    title: 'Hear Oromo music and stories',
    category: 'Culture',
    image: '/images/oromo-culture.jpg',
    alt: 'Traditional Oromo woven garments and cultural hospitality',
    description:
      'Celebrate Oromo traditions, music, handwoven cotton textiles, and community festivals anchored around venues like Galma Shanan Gibe.',
    relatedSlugs: ['galma-shanan-gibe', 'jimma-creative-hub'],
  },
  {
    id: 'local-food-experiences',
    title: 'Share a local meal',
    category: 'Culture',
    image: '/images/jimma-central-market.jpg',
    alt: 'A basket of eggs for sale beside a blue wall in Jimma',
    description:
      'Sample wholesome regional dishes built on teff, enset, local spices, highland honey, and dairy alongside warm Jimma hospitality.',
    relatedSlugs: ['jimma-central-market', 'coffee-cup-plaza'],
  },
  {
    id: 'photography-sightseeing',
    title: 'Photograph the city',
    category: 'City and landscape',
    image: '/images/jimma-merkato.jpg',
    alt: 'Street and buildings in the Merkato area of Jimma',
    description:
      'Pair morning views from Jiren Hill and misty Lake Boye wetlands with afternoon walks along Jimma’s modern Awetu riverside and corridor plazas.',
    relatedSlugs: ['awetu-riverside-park', 'jimma-city-corridor', 'lake-boye'],
  },
  {
    id: 'community-tourism-full',
    title: 'Meet weavers and woodcarvers',
    category: 'Community',
    image: '/images/jimma-market-craft.jpg',
    alt: 'A boy selling traditional toothbrush sticks in Jimma',
    description:
      'Connect with basket weavers, woodcarvers, market vendors, and young creators working inside the restored Jimma Creative Hub.',
    relatedSlugs: ['jimma-creative-hub', 'jimma-central-market'],
  },
  {
    id: 'nature-outdoor-activities',
    title: 'Watch birds at Lake Boye',
    category: 'Nature',
    image: '/images/lake-boye.jpg',
    alt: 'Calm reeds and waterbirds at Lake Boye',
    description:
      'Enjoy birdwatching at Lake Boye, highland trekking toward Dedo’s Qooraa Mountain and Dungee Lake, and peaceful countryside walks.',
    relatedSlugs: ['lake-boye', 'dungee-lake-dedo'],
  },
]
