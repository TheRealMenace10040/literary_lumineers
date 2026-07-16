import { useEffect, useState } from 'react';
import type { Book } from './types';

const STORAGE_KEY = 'literary-lumineers-books';

function load(): Book[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Book[]) : [];
  } catch {
    return [];
  }
}

export function useBooks() {
  const [books, setBooks] = useState<Book[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  function addBook(book: Omit<Book, 'id' | 'addedAt'>) {
    setBooks((prev) => [
      ...prev,
      { ...book, id: crypto.randomUUID(), addedAt: Date.now() },
    ]);
  }

  function updateBook(id: string, patch: Partial<Book>) {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }

  function removeBook(id: string) {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }

  return { books, addBook, updateBook, removeBook };
}
