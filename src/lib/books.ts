import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from '../firebase'
import type { Book, Rating } from '../types'
import type { UserName } from '../users'

export function subscribeToBooks(callback: (books: Book[]) => void) {
  const q = query(collection(db, 'books'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snapshot) => {
    callback(
      snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Book),
    )
  })
}

export function subscribeToRatings(
  bookId: string,
  callback: (ratings: Rating[]) => void,
) {
  const ratingsRef = collection(db, 'books', bookId, 'ratings')
  return onSnapshot(ratingsRef, (snapshot) => {
    callback(
      snapshot.docs.map((d) => ({ user: d.id, ...d.data() }) as Rating),
    )
  })
}

export async function addBook(title: string, author: string, addedBy: UserName) {
  await addDoc(collection(db, 'books'), {
    title: title.trim(),
    author: author.trim(),
    addedBy,
    createdAt: serverTimestamp(),
  })
}

export async function deleteBook(bookId: string) {
  await deleteDoc(doc(db, 'books', bookId))
}

export async function setRating(bookId: string, user: UserName, stars: number) {
  await setDoc(doc(db, 'books', bookId, 'ratings', user), {
    stars,
    updatedAt: serverTimestamp(),
  })
}
