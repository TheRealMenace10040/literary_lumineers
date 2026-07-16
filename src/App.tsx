import { useEffect, useState } from 'react'
import './App.css'
import { AddBookForm } from './components/AddBookForm'
import { BookList } from './components/BookList'
import { UserPicker } from './components/UserPicker'
import { subscribeToBooks } from './lib/books'
import type { Book } from './types'
import type { UserName } from './users'

const STORAGE_KEY = 'literary-lumineers-user'

function App() {
  const [currentUser, setCurrentUser] = useState<UserName | null>(
    () => localStorage.getItem(STORAGE_KEY) as UserName | null,
  )
  const [books, setBooks] = useState<Book[]>([])

  useEffect(() => subscribeToBooks(setBooks), [])

  function handleSelectUser(user: UserName) {
    localStorage.setItem(STORAGE_KEY, user)
    setCurrentUser(user)
  }

  function handleSwitchUser() {
    localStorage.removeItem(STORAGE_KEY)
    setCurrentUser(null)
  }

  if (!currentUser) {
    return <UserPicker onSelect={handleSelectUser} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Literary Lumineers</h1>
        <button type="button" className="switch-user" onClick={handleSwitchUser}>
          Not {currentUser}?
        </button>
      </header>

      <AddBookForm currentUser={currentUser} />
      <BookList books={books} currentUser={currentUser} />
    </div>
  )
}

export default App
