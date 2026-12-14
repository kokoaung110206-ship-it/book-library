import { Link, useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard.jsx'
import { books } from '../books.js'

export default function Catalog() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre')

  return (
    <section>
      <h1>Catalog</h1>
      <div className="genre-links">
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
        <Link to="/books">All books</Link>
      </div>

      {genre && <p className="selected-genre"><strong>Selected genre: {genre}</strong></p>}

      <div className="grid">
        {books.map((b) => (
          <BookCard
            key={b.id}
            title={b.title}
            author={b.author}
            genre={b.genre}
            availability={b.availability}
            url={`/books/${b.id}`}
          />
        ))}
      </div>
    </section>
  )
}
