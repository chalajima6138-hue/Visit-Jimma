# Visit Jimma

A travel guide to Jimma City and the Jimma Zone in Oromia, Ethiopia. Visitors
can look around places in 360° and 3D, read about the palace, the coffee, the
mountains and the five Gibe kingdoms, and ask to book a trip.

![Abba Jifar Palace doorway](public/images/abba-jifar-doorway.jpg)

## What is on the site

| Page | Address |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Destinations, with a map and filters | `/destinations` |
| Jimma City, Jimma Zone, and woredas and towns | `/jimma-city`, `/jimma-zone`, `/destinations/areas` |
| Things to do, and culture | `/experiences`, `/culture` |
| Digital resources: 360° and 3D views | `/digital-resources` |
| Photo gallery | `/gallery` |
| Travel guide | `/travel-guide` |
| Contact | `/contact` |
| Book the trip, and check a booking | `/book`, `/my-booking` |
| Admin page, from the backend | `/api/admin` |

## Start the project

You need [Node.js](https://nodejs.org) 22.12 or newer, and Git.

```bash
git clone https://github.com/chalajima6138-hue/Visit-Jimma.git
cd Visit-Jimma
npm install
npm run dev
```

Open http://localhost:5173. Every page works this way. Bookings, messages,
reviews and uploading your own 360° pictures also need the backend.

### Start the backend

The backend is PHP with a MongoDB Atlas cloud database. Follow
[api/README.md](api/README.md) once to create the database and connect it with
`npm run api:setup`. After that, run these in two terminals:

```bash
npm run api
```

```bash
npm run dev
```

Keep the database password out of GitHub. The setup saves it in
`api/storage/config.php`, which Git ignores.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site while you work on it |
| `npm run build` | Makes the finished site in `dist/` |
| `npm run preview` | Shows the finished site on your computer |
| `npm run lint` | Checks the code for mistakes |
| `npm run api` | Starts the PHP backend |
| `npm run api:setup` | Connects the database and sets the admin password |

## Where things are

```
api/            PHP backend, and its own README
public/images/  Photos
public/video/   The film on the home page
src/components/ Parts shared between pages
src/data/       The content: places, tours, kingdoms, menu
src/pages/      One file for each page
```

## Change the content

- **A place:** edit `src/data/destinations.js`. Put its photo in
  `public/images/`.
- **The menu:** edit `src/data/navigation.js`. The footer uses it too.
- **A 360° or 3D view:** edit `src/data/tours.js`, or upload a 360° picture on
  the admin page.

Use sharp, recent photos, at least 1600 pixels wide, that you have permission to
use. Add where each one came from to `public/photo-credits.txt`.

## 360° and 3D views

The 360° views of Lake Boye, Seka Waterfalls, Jimma City, Abba Jifar Palace, the
city park and the university come from the
[Jimma virtual tour](https://procommunicationandevents.com/jimma.html) that
[Visit Oromia](https://visitoromia.org/digital-resources) also shows. The site
opens that tour in a window and does not copy its pictures, so these views need
that website to be online.

The 3D landscapes are drawn by [MapLibre](https://maplibre.org) from satellite
pictures (Esri World Imagery and Sentinel-2 cloudless) and measured heights
(Mapzen Terrain Tiles).

## Built with

React, Vite, Tailwind CSS, React Router, Leaflet, MapLibre, Photo Sphere Viewer,
PHP and MongoDB Atlas.

## Put it online

`npm run build` makes the site in `dist/`. Hosting for static files shows the
pages if it sends unknown addresses to `index.html`. Bookings and forms need
hosting with PHP. The steps are in [api/README.md](api/README.md#put-it-online).
