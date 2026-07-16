import { useMemo, useState } from 'react';
import { useBooks } from './useBooks';
import { BookCard } from './components/BookCard';
import { BookForm } from './components/BookForm';
import type { ReadingStatus } from './types';
import { STATUS_LABEL } from './types';

type FilterValue = ReadingStatus | 'all';

function App() {
  const { books, addBook, updateBook, removeBook } = useBooks();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [formOpen, setFormOpen] = useState(false);

  const filtered = useMemo(
    () => (filter === 'all' ? books : books.filter((b) => b.status === filter)),
    [books, filter],
  );

  const counts = useMemo(
    () => ({
      all: books.length,
      want: books.filter((b) => b.status === 'want').length,
      reading: books.filter((b) => b.status === 'reading').length,
      finished: books.filter((b) => b.status === 'finished').length,
    }),
    [books],
  );

  return (
    <div className="mx-auto min-h-svh max-w-3xl px-4 pb-24 pt-10">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-wood-dark sm:text-5xl">
          📖 Literary Lumineers
        </h1>
        <p className="mt-2 text-wood-light">A cozy corner to track what your book club is reading.</p>
      </header>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {(['all', 'want', 'reading', 'finished'] as FilterValue[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              filter === f
                ? 'border-wood bg-wood text-parchment'
                : 'border-gold/40 bg-white/40 text-wood-light hover:bg-white/70'
            }`}
          >
            {f === 'all' ? 'All' : STATUS_LABEL[f]} ({counts[f]})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center text-wood-light">
          <p className="text-lg">
            {books.length === 0 ? 'No books yet — add your first one!' : 'No books in this shelf.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered
            .slice()
            .sort((a, b) => b.addedAt - a.addedAt)
            .map((book) => (
              <BookCard key={book.id} book={book} onUpdate={updateBook} onRemove={removeBook} />
            ))}
        </div>
      )}

      <button
        onClick={() => setFormOpen(true)}
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-wood text-2xl text-parchment shadow-lg transition hover:bg-wood-light active:scale-95"
        aria-label="Add a book"
      >
        +
      </button>

      {formOpen && <BookForm onAdd={addBook} onClose={() => setFormOpen(false)} />}
    </div>
  );
}

export default App;
