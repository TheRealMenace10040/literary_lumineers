import type { Timestamp } from 'firebase/firestore'
import type { UserName } from './users'

export interface Book {
  id: string
  title: string
  author: string
  addedBy: UserName
  createdAt: Timestamp | null
}

export interface Rating {
  user: UserName
  stars: number
  updatedAt: Timestamp | null
}
