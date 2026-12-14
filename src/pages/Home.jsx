import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Welcome to the Book Library</h1>
      <p>Browse our small collection of fiction and science titles.</p>
      <Link to="/books" className="button">Go to the catalog</Link>
    </section>
  )
}
