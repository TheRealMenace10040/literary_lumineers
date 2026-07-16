import { useState } from 'react';
import type { Book, ReadingStatus } from '../types';
import { STATUS_LABEL } from '../types';

interface Props {
  book: Book;
  onUpdate: (id: string, patch: Partial<Book>) => void;
  onRemove: (id: string) => void;
}

const STATUS_COLORS: Record<ReadingStatus, string> = {
  want: 'bg-gold-light/40 text-wood-dark',
  reading: 'bg-gold text-wood-dark',
  finished: 'bg-wood text-parchment',
};

export function BookCard({ book, onUpdate, onRemove }: Props) {
  const [notesOpen, setNotesOpen] = useState(false);
  const progress =
    book.totalPages > 0 ? Math.min(100, Math.round((book.currentPage / book.totalPages) * 100)) : 0;

  return (
    <div className="flex flex-col rounded-lg border border-gold/30 bg-white/50 p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold leading-snug text-wood-dark">{book.title}</h3>
          <p className="text-sm text-wood-light">{book.author}</p>
        </div>
        <button
          onClick={() => onRemove(book.id)}
          aria-label="Remove book"
          className="shrink-0 rounded px-2 py-1 text-wood-light/60 hover:bg-wood/10 hover:text-wood-dark"
        >
          ✕
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {(['want', 'reading', 'finished'] as ReadingStatus[]).map((s) => (
          <button
            key={s}
            onClick={() => onUpdate(book.id, { status: s })}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              book.status === s ? STATUS_COLORS[s] : 'bg-wood/5 text-wood-light hover:bg-wood/10'
            }`}
          >
            {STATUS_LABEL[s]}
          </button>
        ))}
      </div>

      {book.status === 'reading' && book.totalPages > 0 && (
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-xs text-wood-light">
            <span>
              Page {book.currentPage} / {book.totalPages}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-wood/10">
            <div
              className="h-full rounded-full bg-gold transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={book.totalPages}
            value={book.currentPage}
            onChange={(e) => onUpdate(book.id, { currentPage: Number(e.target.value) })}
            className="mt-2 w-full accent-[#c99b3c]"
          />
        </div>
      )}

      {book.status === 'finished' && (
        <div className="mt-3 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => onUpdate(book.id, { rating: n === book.rating ? 0 : n })}
              className={`text-lg ${n <= book.rating ? 'text-gold' : 'text-wood/20'}`}
              aria-label={`Rate ${n} stars`}
            >
              ★
            </button>
          ))}
        </div>
      )}

      <button
        onClick={() => setNotesOpen((v) => !v)}
        className="mt-3 self-start text-xs font-medium text-wood-light underline decoration-gold/50 underline-offset-2 hover:text-wood-dark"
      >
        {notesOpen ? 'Hide notes' : book.notes ? 'View notes' : 'Add notes'}
      </button>

      {notesOpen && (
        <textarea
          value={book.notes}
          onChange={(e) => onUpdate(book.id, { notes: e.target.value })}
          placeholder="Discussion notes, favorite quotes, thoughts..."
          rows={3}
          className="mt-2 w-full rounded border border-gold/30 bg-white/60 p-2 text-sm outline-none focus:border-gold"
        />
      )}
    </div>
  );
}
