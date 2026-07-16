import { useState } from 'react';
import type { Book, ReadingStatus } from '../types';

interface Props {
  onAdd: (book: Omit<Book, 'id' | 'addedAt'>) => void;
  onClose: () => void;
}

export function BookForm({ onAdd, onClose }: Props) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<ReadingStatus>('want');
  const [totalPages, setTotalPages] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      title: title.trim(),
      author: author.trim() || 'Unknown',
      status,
      totalPages: Number(totalPages) || 0,
      currentPage: 0,
      rating: 0,
      notes: '',
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-wood-dark/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg border-2 border-gold/40 bg-parchment p-6 shadow-2xl"
      >
        <h2 className="mb-4 text-2xl font-bold text-wood-dark">Add a Book</h2>

        <label className="mb-3 block">
          <span className="mb-1 block text-sm font-medium text-wood-light">Title</span>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border border-gold/40 bg-white/60 px-3 py-2 outline-none focus:border-gold"
            placeholder="The Secret History"
          />
        </label>

        <label className="mb-3 block">
          <span className="mb-1 block text-sm font-medium text-wood-light">Author</span>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full rounded border border-gold/40 bg-white/60 px-3 py-2 outline-none focus:border-gold"
            placeholder="Donna Tartt"
          />
        </label>

        <div className="mb-4 flex gap-3">
          <label className="flex-1">
            <span className="mb-1 block text-sm font-medium text-wood-light">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ReadingStatus)}
              className="w-full rounded border border-gold/40 bg-white/60 px-3 py-2 outline-none focus:border-gold"
            >
              <option value="want">Want to Read</option>
              <option value="reading">Currently Reading</option>
              <option value="finished">Finished</option>
            </select>
          </label>
          <label className="flex-1">
            <span className="mb-1 block text-sm font-medium text-wood-light">Total pages</span>
            <input
              type="number"
              min={0}
              value={totalPages}
              onChange={(e) => setTotalPages(e.target.value)}
              className="w-full rounded border border-gold/40 bg-white/60 px-3 py-2 outline-none focus:border-gold"
              placeholder="320"
            />
          </label>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded px-4 py-2 text-wood-light hover:bg-wood/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded bg-wood px-4 py-2 font-medium text-parchment shadow hover:bg-wood-light"
          >
            Add Book
          </button>
        </div>
      </form>
    </div>
  );
}
