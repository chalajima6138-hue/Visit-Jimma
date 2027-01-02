import { createBrowserRouter, redirect, RouterProvider } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const page = (load) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    HydrateFallback: () => null,
    children: [
      { path: '/', element: <Home /> },
      { path: '/destinations', lazy: page(() => import('./pages/Destinations')) },
      { path: '/destinations/areas', lazy: page(() => import('./pages/AreasDirectory')) },
      { path: '/destinations/:id', lazy: page(() => import('./pages/DestinationDetails')) },
      { path: '/jimma-city', lazy: page(() => import('./pages/JimmaCity')) },
      { path: '/jimma-zone', lazy: page(() => import('./pages/JimmaZone')) },
      { path: '/experiences', lazy: page(() => import('./pages/Experiences')) },
      { path: '/culture', lazy: page(() => import('./pages/Culture')) },
      { path: '/gallery', lazy: page(() => import('./pages/GalleryPage')) },
      { path: '/digital-resources', lazy: page(() => import('./pages/DigitalResources')) },
      { path: '/360-views', element: null, loader: ({ request }) => redirect(`/digital-resources${new URL(request.url).search}`) },
      { path: '/book', lazy: page(() => import('./pages/Book')) },
      { path: '/plan-a-trip', element: null, loader: ({ request }) => redirect(`/book${new URL(request.url).search}`) },
      { path: '/my-booking', lazy: page(() => import('./pages/MyBooking')) },
      { path: '/travel-guide', lazy: page(() => import('./pages/TravelGuide')) },
      { path: '/about', lazy: page(() => import('./pages/About')) },
      { path: '/contact', lazy: page(() => import('./pages/Contact')) },
      { path: '*', element: <NotFound /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
