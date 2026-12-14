import { Routes, Route, Link, Outlet } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import BookDetail from './pages/BookDetail.jsx'

export default function App() {
  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">Book Library</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/books">Catalog</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* /books/:id is nested under /books */}
          <Route path="/books" element={<Outlet />}>
            <Route index element={<Catalog />} />
            <Route path=":id" element={<BookDetail />} />
          </Route>
        </Routes>
      </main>
    </>
  )
}
