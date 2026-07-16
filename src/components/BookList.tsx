import type { Book } from '../types'
import type { UserName } from '../users'
import { BookCard } from './BookCard'

interface Props {
  books: Book[]
  currentUser: UserName
}

export function BookList({ books, currentUser }: Props) {
  if (books.length === 0) {
    return <p className="empty-state">No books yet — add the first one above!</p>
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} currentUser={currentUser} />
      ))}
    </ul>
  )
}
