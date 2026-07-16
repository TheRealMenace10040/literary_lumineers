export type ReadingStatus = 'want' | 'reading' | 'finished';

export interface Book {
  id: string;
  title: string;
  author: string;
  status: ReadingStatus;
  totalPages: number;
  currentPage: number;
  rating: number; // 0-5, only meaningful when finished
  notes: string;
  addedAt: number;
}

export const STATUS_LABEL: Record<ReadingStatus, string> = {
  want: 'Want to Read',
  reading: 'Currently Reading',
  finished: 'Finished',
};
