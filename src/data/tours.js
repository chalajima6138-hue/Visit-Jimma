/**
 * 360° and 3D views, one entry per place.
 *
 * `scenes` with a `pano` are real 360° photographs from the Jimma tour that
 * Visit Oromia shows on its own site. They are embedded, not copied. `camera`
 * adds a 3D landscape built from satellite pictures and measured heights.
 */
const TOUR = 'https://procommunicationandevents.com/jimma.html'

const scene = (label, pano) => ({
  id: pano,
  label,
  frame: `${TOUR}?s=${pano}&skipintro=true`,
})

const landscape = (camera) => ({ id: 'landscape', label: '3D landscape', camera })

export const PLACE_TOURS = [
  {
    id: 'lake-boye',
    places: ['lake-boye'],
    title: 'Lake Boye',
    image: '/images/lake-boye.jpg',
    scenes: [
      scene('From above', 'pano29'),
      scene('Lakeside', 'pano306'),
      scene('Waterfront steps', 'pano74'),
      scene('Gardens', 'pano333'),
      landscape({ center: [36.8713, 7.6627], zoom: 14.2, pitch: 64, bearing: 150 }),
    ],
  },
  {
    id: 'seka-waterfalls',
    places: ['seka-waterfalls'],
    title: 'Seka Waterfalls',
    image: '/images/coffee-by-waterfall.jpg',
    scenes: [
      scene('At the falls', 'pano300'),
      scene('Under the trees', 'pano297'),
      scene('By the river', 'pano303'),
      landscape({ center: [36.71722, 7.61056], zoom: 15, pitch: 62, bearing: 200 }),
    ],
  },
  {
    id: 'jimma-city',
    places: ['coffee-pot-monument', 'coffee-cup-plaza'],
    title: 'Jimma City',
    image: '/images/coffee-cup-day.jpg',
    scenes: [
      scene('Monument roundabout', 'pano35'),
      scene('City centre from above', 'pano32'),
      scene('Coffee cup', 'pano59'),
      scene('Green footbridge', 'pano221'),
      scene('Shopping arcade', 'pano239'),
      landscape({ center: [36.8352, 7.6759], zoom: 14.6, pitch: 64, bearing: 30 }),
    ],
  },
  {
    id: 'abba-jifar-palace',
    places: ['abba-jifar-palace'],
    title: 'Abba Jifar Palace',
    image: '/images/abba-jifar-doorway.jpg',
    scenes: [
      scene('From above', 'pano22'),
      scene('Front', 'pano26'),
      scene('Courtyard', 'pano53'),
      scene('Veranda', 'pano182'),
      scene('Carved door', 'pano129'),
      landscape({ center: [36.87282, 7.70104], zoom: 14.8, pitch: 64, bearing: -20 }),
    ],
  },
  {
    id: 'city-park',
    places: ['jimma-city-corridor'],
    title: 'City park at dusk',
    image: '/images/corridor-street-night.jpg',
    scenes: [
      scene('Fountain', 'pano254'),
      scene('Gardens', 'pano263'),
      scene('Pavilion', 'pano266'),
      scene('Lamps', 'pano272'),
    ],
  },
  {
    id: 'jimma-university',
    places: ['jimma-university-campus'],
    title: 'Jimma University gate',
    image: '/images/jimma-university-gate.jpg',
    scenes: [scene('Main gate', 'pano248'), scene('Gate and road', 'pano245')],
  },
  {
    id: 'mount-maigudo',
    places: ['mount-maigudo'],
    title: 'Mount Maigudo',
    image: '/images/mount-maigudo-3d.jpg',
    scenes: [landscape({ center: [37.2061, 7.4915], zoom: 13.2, pitch: 75, bearing: 180, imagery: 'cloudless' })],
  },
  {
    id: 'qooraa-mountain',
    places: ['qooraa-mountain'],
    title: 'Qooraa Mountain',
    image: '/images/qooraa-mountain-3d.jpg',
    scenes: [landscape({ center: [36.762, 7.4287], zoom: 13.2, pitch: 75, bearing: 180, imagery: 'cloudless' })],
  },
  {
    id: 'jiren-mountain',
    places: ['jiren-mountain'],
    title: 'Jiren Mountain',
    image: '/images/jiren-mountain-3d.jpg',
    scenes: [
      landscape({ center: [36.87325, 7.67967], zoom: 14.4, pitch: 66, bearing: 60 }),
    ],
  },
]
