import type { PhotoBook } from '@/types/content'
import { readContent } from '@/services/source'

export const getPhotoBook = () => readContent('photos') as Promise<PhotoBook>
