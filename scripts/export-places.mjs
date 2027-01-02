/** Writes api/places.json so PHP knows the same places as the website. */
import { writeFileSync } from 'node:fs'
import { ALL_DESTINATIONS } from '../src/data/destinations.js'

const places = Object.fromEntries(ALL_DESTINATIONS.map((place) => [place.slug, place.name]))
writeFileSync(new URL('../api/places.json', import.meta.url), `${JSON.stringify(places, null, 2)}\n`)
