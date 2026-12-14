import { Link } from 'react-router-dom'

// Five props: four text values + a fixed URL for the "View book" link
export default function BookCard({ title, author, genre, availability, url }) {
  return (
    <article className="book-card">
      <h3>{title}</h3>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Genre:</strong> {genre}</p>
      <p>
        <strong>Availability:</strong>{' '}
        <span className={availability === 'Available' ? 'tag ok' : 'tag out'}>{availability}</span>
      </p>
      <Link to={url} className="view-link">View book</Link>
    </article>
  )
}
