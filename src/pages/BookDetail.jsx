import { Link, useParams } from 'react-router-dom'

export default function BookDetail() {
  const { id } = useParams()
  return (
    <section>
      <h1>Book details</h1>
      <p><strong>Book ID: {id}</strong></p>
      <Link to="/books" className="button">Back to catalog</Link>
    </section>
  )
}
