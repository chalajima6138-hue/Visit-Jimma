import MainLayout from '../layouts/MainLayout'
import Button from '../components/Button'

function NotFound() {
  return (
    <MainLayout>
      <section className="section-space bg-cream">
        <div className="container-editorial max-w-2xl text-center space-y-5">
          <p className="text-eyebrow text-coffee">404 · Page Not Found</p>
          <h1 className="heading-section">This Trail Could Not Be Found</h1>
          <p className="body-base text-muted">
            The page you requested does not exist or may have moved. Explore our
            destinations across Jimma City and Jimma Zone below.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="primary" to="/">
              Back to Homepage
            </Button>
            <Button variant="secondary" to="/destinations">
              Browse Destinations
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default NotFound
