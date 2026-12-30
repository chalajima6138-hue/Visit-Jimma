/**
 * Curated visitor experiences across Jimma City and Jimma Zone.
 * EXPERIENCES powers the Homepage; ALL_EXPERIENCES powers /experiences.
 */
export const EXPERIENCES = [
  {
    id: 'coffee-tourism',
    title: 'Coffee Tourism',
    subtitle: 'From Shade-Grown Cherry to Jebena',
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
    title: 'Cultural Experiences',
    subtitle: 'Oromo Hospitality & Traditions',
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
    title: 'Historical Exploration',
    subtitle: 'The Legacy of the Gibe Kingdoms',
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
    title: 'Nature & Sightseeing',
    subtitle: 'Highlands, Wetlands & Flora',
    description:
      'Explore Jimma’s evergreen hills, botanical greenery, and the calm waters of Lake Boye along the Awetu river valley.',
    image: '/images/jimma-botanical.jpg',
    alt: 'Lush flowering flora in the humid highland climate of Jimma, Ethiopia',
    to: '/destinations/lake-boye',
    featured: false,
    relatedSlugs: ['lake-boye', 'belete-gera-forest', 'dungee-lake-dedo'],
  },
  {
    id: 'local-food-traditions',
    title: 'Local Food & Traditions',
    subtitle: 'Shared Plates & Regional Flavors',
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
    title: 'Community Experiences',
    subtitle: 'Artisans & Everyday Markets',
    description:
      'Meet local craftspeople and traders across Jimma’s open markets, discovering natural woodcraft, woven goods, and warm daily encounters.',
    image: '/images/jimma-market-craft.jpg',
    alt: 'Local vendor selling traditional natural crafts in Jimma, Ethiopia',
    to: '/destinations/jimma-central-market',
    featured: false,
    relatedSlugs: ['jimma-central-market', 'jimma-creative-hub'],
  },
]

export const ALL_EXPERIENCES = [
  {
    id: 'coffee-farm-experiences',
    title: 'Coffee Farm & Forest Walks',
    category: 'Coffee',
    image: '/images/jimma-coffee-farm.jpg',
    alt: 'Ripe red coffee cherries on shaded trees in Jimma highlands',
    description:
      'Visit smallholder shade-grown coffee plots across Manna, Gomma, and Choche to learn how native canopy supports Coffea arabica.',
    relatedSlugs: ['jimma-coffee-landscapes', 'choche-coffee-heritage'],
  },
  {
    id: 'traditional-coffee-ceremonies',
    title: 'Traditional Ethiopian Coffee Ceremonies',
    category: 'Coffee & Culture',
    image: '/images/coffee-ceremony-jebena.jpg',
    alt: 'Ethiopian clay jebena pot and coffee cups',
    description:
      'Experience the unhurried ritual of washing, roasting green beans over charcoal, grinding, and sharing three rounds of freshly brewed buna.',
    relatedSlugs: ['galma-shanan-gibe', 'coffee-pot-monument'],
  },
  {
    id: 'historical-exploration-full',
    title: 'Historical & Royal Heritage Exploration',
    category: 'Heritage',
    image: '/images/abba-jifar-palace.jpg',
    alt: 'Abba Jifar Palace in Jiren, Jimma',
    description:
      'Discover the legacy of the five Gibe monarchies (Shanan Gibe) from Abba Jifar Palace on Jiren Hill to the galleries of Jimma Museum.',
    relatedSlugs: ['abba-jifar-palace', 'jimma-museum'],
  },
  {
    id: 'waterfall-exploration',
    title: 'Waterfall Exploration Across Jimma Zone',
    category: 'Nature',
    image: null,
    alt: 'Waterfalls across Seka Chekorsa, Gomma, Dedo, Manna, and Sokoru',
    description:
      'Venture beyond the city toward cascades in Seka Chekorsa, Kolombo and Doggajja in Gomma, Dedo’s highland falls, and Sokoru’s Gibe Waterfall.',
    relatedSlugs: ['seka-waterfalls', 'gomma-waterfalls-caves', 'dungee-lake-dedo', 'sokoru-gibe-kecho'],
  },
  {
    id: 'forest-experiences',
    title: 'Afromontane Forest Immersion',
    category: 'Nature',
    image: '/images/jimma-botanical.jpg',
    alt: 'Lush forest greenery in Jimma Zone',
    description:
      'Explore parts of the Belete-Gera Forest Priority Area—home to towering indigenous trees, wild coffee understory, woodland birds, and forest honey.',
    relatedSlugs: ['belete-gera-forest', 'gera-natural-wonders'],
  },
  {
    id: 'oromo-cultural-experiences',
    title: 'Oromo Cultural Experiences',
    category: 'Culture',
    image: '/images/oromo-culture.jpg',
    alt: 'Traditional Oromo woven garments and cultural hospitality',
    description:
      'Celebrate Oromo traditions, music, handwoven cotton textiles, and community festivals anchored around venues like Galma Shanan Gibe.',
    relatedSlugs: ['galma-shanan-gibe', 'jimma-creative-hub'],
  },
  {
    id: 'local-food-experiences',
    title: 'Local Food & Culinary Hospitality',
    category: 'Culture',
    image: '/images/jimma-central-market.jpg',
    alt: 'Fresh produce and ingredients in Jimma Central Market',
    description:
      'Sample wholesome regional dishes built on teff, enset, local spices, highland honey, and dairy alongside warm Jimma hospitality.',
    relatedSlugs: ['jimma-central-market', 'coffee-cup-plaza'],
  },
  {
    id: 'photography-sightseeing',
    title: 'Photography & Urban Sightseeing',
    category: 'City & Landscape',
    image: '/images/jimma-avenue.jpg',
    alt: 'Tree-lined street and daylight scenery in Jimma',
    description:
      'Pair morning views from Jiren Hill and misty Lake Boye wetlands with afternoon walks along Jimma’s modern Awetu riverside and corridor plazas.',
    relatedSlugs: ['awetu-riverside-park', 'jimma-city-corridor', 'lake-boye'],
  },
  {
    id: 'community-tourism-full',
    title: 'Community & Artisan Tourism',
    category: 'Community',
    image: '/images/jimma-market-craft.jpg',
    alt: 'Local crafts in Jimma market',
    description:
      'Connect with basket weavers, woodcarvers, market vendors, and young creators working inside the restored Jimma Creative Hub.',
    relatedSlugs: ['jimma-creative-hub', 'jimma-central-market'],
  },
  {
    id: 'nature-outdoor-activities',
    title: 'Lakes, Wetlands & Highland Views',
    category: 'Nature',
    image: '/images/lake-boye.jpg',
    alt: 'Calm reeds and waterbirds at Lake Boye',
    description:
      'Enjoy birdwatching at Lake Boye, highland trekking toward Dedo’s Qooraa Mountain and Dungee Lake, and peaceful countryside walks.',
    relatedSlugs: ['lake-boye', 'dungee-lake-dedo'],
  },
]
