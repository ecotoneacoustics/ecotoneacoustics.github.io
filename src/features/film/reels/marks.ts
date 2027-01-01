/* Places the menu, links and the back button can jump to, and the chapters for the list at the lower right. */

import { filmTime, beat } from '@/engine/film/stories'

// from walk time to the clock of a reel (engine/film/stories.ts)
const A = (t) => filmTime(t, 1),
  O = (t) => filmTime(t, 2),
  C = (t) => filmTime(t, 3)
/** which reel, and where on its clock */
export const marks: Record<string, [number, number]> = {
  home: [1, 0],
  auditorium: [1, 0.8],
  hall: [1, 8.0],
  speakers: [1, beat('hall-speakers') + 0.6],
  'hall-ceiling': [1, beat('hall-ceiling') + 0.8],
  'hall-walls': [1, beat('hall-walls') + 0.6],
  'hall-seats': [1, beat('hall-seats') + 0.8],
  untreated: [1, A(10.55)],
  compare: [1, A(11.75)],
  passage: [1, A(17.0)],
  'home-theatre': [1, A(19.8)],
  'theatre-parts': [1, A(20.25) + 0.6],
  office: [2, 0.1],
  'office-ceiling': [2, 1.95],
  'office-parts': [2, beat('office-glass') + 0.5],
  partition: [2, O(4.5)],
  classroom: [3, 0.1],
  'class-ceiling': [3, 1.95],
  'class-parts': [3, beat('class-walls') + 0.5],
  'last-row': [3, C(3.8)],
}
// the names these places had in earlier versions, for links from elsewhere
Object.entries({
  beyond: 'hall',
  echo: 'untreated',
  calm: 'compare',
  acoustics: 'hall',
  paneling: 'hall-walls',
  wood: 'hall-walls',
  ceiling: 'hall-ceiling',
}).forEach(([was, is]) => {
  marks[was] = marks[is]
})
/** the chapters for the list at the lower right: where each one begins */
export const chapters: [reel: number, at: number, id: string][] = [
  [1, 0.75, 'auditorium'],
  [1, 7.6, 'hall'],
  [1, A(8.6) + 0.02, 'speakers'],
  [1, beat('hall-ceiling'), 'hall-ceiling'],
  [1, beat('hall-walls'), 'hall-walls'],
  [1, beat('hall-seats'), 'hall-seats'],
  [1, A(8.9), 'untreated'],
  [1, A(10.9), 'compare'],
  [1, A(14.6), 'passage'],
  [1, A(19.2), 'home-theatre'],
  [1, A(20.25) + 0.02, 'theatre-parts'],
  [2, 0, 'office'],
  [2, 1.05, 'office-ceiling'],
  [2, beat('office-glass'), 'office-parts'],
  [2, O(2.8), 'partition'],
  [3, 0, 'classroom'],
  [3, 1.0, 'class-ceiling'],
  [3, beat('class-walls'), 'class-parts'],
  [3, C(2.8), 'last-row'],
]
