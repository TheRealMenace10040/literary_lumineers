import { useState } from 'react'
import type { FormEvent } from 'react'
import { addBook } from '../lib/books'
import type { UserName } from '../users'

interface Props {
  currentUser: UserName
}

export function AddBookForm({ currentUser }: Props) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return

    setSubmitting(true)
    try {
      await addBook(title, author, currentUser)
      setTitle('')
      setAuthor('')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="add-book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Book title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Book title"
        required
      />
      <input
        type="text"
        placeholder="Author (optional)"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        aria-label="Author"
      />
      <button type="submit" disabled={submitting || !title.trim()}>
        Add book
      </button>
    </form>
  )
}
