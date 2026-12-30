export const NAV_ITEMS = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'Destinations',
    to: '/destinations',
    children: [
      { label: 'All Destinations', to: '/destinations' },
      { label: 'Jimma City', to: '/jimma-city' },
      { label: 'Jimma Zone', to: '/jimma-zone' },
      { label: 'Woredas & Towns', to: '/destinations/areas' },
    ],
  },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Culture & Heritage', to: '/culture' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Travel Guide', to: '/travel-guide' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_HIGHLIGHTS = [
  { label: 'Jimma City Guide', to: '/jimma-city' },
  { label: 'Entire Jimma Zone', to: '/jimma-zone' },
  { label: 'Woredas & Towns Directory', to: '/destinations/areas' },
  { label: 'Abba Jifar Palace', to: '/destinations/abba-jifar-palace' },
  { label: 'Galma Shanan Gibe', to: '/destinations/galma-shanan-gibe' },
  { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
]
