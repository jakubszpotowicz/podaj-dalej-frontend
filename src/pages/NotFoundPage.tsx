import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main>
      <h1>404 – Nie znaleziono strony</h1>
      <Link to="/">Wróć na stronę główną</Link>
    </main>
  )
}
