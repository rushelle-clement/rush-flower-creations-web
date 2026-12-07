import Seo from '../components/Seo'
import Button from '../components/Button'
import Ornament from '../components/Ornament'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-center justify-center pt-32 pb-20 text-center">
      <Seo title="Page not found" />
      <p className="font-display text-8xl text-primary/40 italic">404</p>
      <h1 className="mt-4 text-4xl">This page has wilted</h1>
      <Ornament className="mx-auto mt-5" />
      <p className="mt-5 text-text-light">The page you’re looking for doesn’t exist.</p>
      <Button to="/" className="mt-8">Back to home</Button>
    </section>
  )
}
