import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container text-center">
      <h2 className="text-3xl md:text-5xl font-bold mb-4">Page Not Found</h2>
      <p className="text-white/70 mb-6">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="text-primary underline">Back to Home</Link>
    </section>
  )
}
