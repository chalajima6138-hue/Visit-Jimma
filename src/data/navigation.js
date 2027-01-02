/** Main menu, in order. `button` marks the one item drawn as a button. */
export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Destinations',
    children: [
      { label: 'All destinations', to: '/destinations' },
      { label: 'Jimma City', to: '/jimma-city' },
      { label: 'Jimma Zone', to: '/jimma-zone' },
      { label: 'Woredas and towns', to: '/destinations/areas' },
      { label: 'Things to do', to: '/experiences' },
      { label: 'Culture', to: '/culture' },
    ],
  },
  {
    label: 'Digital resources',
    children: [
      { label: '360° and 3D views', to: '/digital-resources' },
      { label: 'Photo gallery', to: '/gallery' },
    ],
  },
  { label: 'Travel guide', to: '/travel-guide' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book the trip', to: '/book', button: true },
]

/** Shown in the phone menu and the footer, where there is room. */
export const CHECK_BOOKING = { label: 'Check a booking', to: '/my-booking' }
