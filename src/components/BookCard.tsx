import { useEffect, useState } from 'react'
import { deleteBook, setRating, subscribeToRatings } from '../lib/books'
import { USERS, type UserName } from '../users'
import type { Book, Rating } from '../types'
import { StarRating } from './StarRating'

interface Props {
  book: Book
  currentUser: UserName
}

export function BookCard({ book, currentUser }: Props) {
  const [ratings, setRatings] = useState<Rating[]>([])

  useEffect(() => subscribeToRatings(book.id, setRatings), [book.id])

  const myRating = ratings.find((r) => r.user === currentUser)?.stars ?? 0
  const average = ratings.length
    ? ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length
    : 0

  function handleDelete() {
    if (window.confirm(`Remove "${book.title}" for everyone?`)) {
      deleteBook(book.id)
    }
  }

  return (
    <li className="book-card">
      <div className="book-card-header">
        <div className="book-info">
          <h3>{book.title}</h3>
          {book.author && <p className="book-author">{book.author}</p>}
          <p className="book-added-by">Added by {book.addedBy}</p>
        </div>
        <button
          type="button"
          className="book-delete"
          onClick={handleDelete}
          aria-label={`Remove ${book.title}`}
        >
          ✕
        </button>
      </div>

      <div className="book-rating-row">
        <span className="book-rating-label">Your rating</span>
        <StarRating
          value={myRating}
          onChange={(stars) => setRating(book.id, currentUser, stars)}
        />
      </div>

      <div className="book-rating-row">
        <span className="book-rating-label">Average</span>
        <span className="book-average">
          {average > 0 ? `${average.toFixed(1)} ★ (${ratings.length})` : 'No ratings yet'}
        </span>
      </div>

      <ul className="book-rating-breakdown">
        {USERS.map((user) => {
          const r = ratings.find((rating) => rating.user === user)
          return (
            <li key={user}>
              <span>{user}</span>
              <span>{r ? `${r.stars} ★` : '—'}</span>
            </li>
          )
        })}
      </ul>
    </li>
  )
}
