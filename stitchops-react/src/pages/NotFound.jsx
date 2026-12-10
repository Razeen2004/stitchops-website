import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found – StitchOps')
  return (
    <section className="container notfound">
      <span className="notfound__code">404</span>
      <h1 className="h2">This thread came loose.</h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <Link className="btn btn-o" to="/">
        Back to home
      </Link>
    </section>
  )
}
