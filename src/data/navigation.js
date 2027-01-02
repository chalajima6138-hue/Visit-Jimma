export const NAV_ITEMS = [
  {
    label: 'Places',
    children: [
      { label: 'All places', to: '/destinations' },
      { label: 'Jimma City', to: '/jimma-city' },
      { label: 'Jimma Zone', to: '/jimma-zone' },
      { label: 'Woredas and towns', to: '/destinations/areas' },
    ],
  },
  {
    label: 'Things to do',
    children: [
      { label: 'Experiences', to: '/experiences' },
      { label: 'Culture', to: '/culture' },
    ],
  },
  {
    label: 'Photos and 360°',
    children: [
      { label: 'Gallery', to: '/gallery' },
      { label: '360° views', to: '/360-views' },
    ],
  },
  {
    label: 'Plan a visit',
    children: [
      { label: 'Travel guide', to: '/travel-guide' },
      { label: 'Book a trip', to: '/book' },
      { label: 'Check a booking', to: '/my-booking' },
    ],
  },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
