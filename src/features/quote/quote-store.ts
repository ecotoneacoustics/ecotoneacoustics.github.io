/* The quotation list: what was chosen on the Products and VR pages. It stays in this browser until the enquiry is sent.
   This is the only place that reads or writes it. A cart on a server can take its place later without a change in the pages. */

export interface QuoteItem {
  id: string
  name: string
  kind?: string
  choice?: string
  image?: string
  link?: string
  product?: string
  amount?: string
}
/** fresh: a product was just added */
type Listener = (list: QuoteItem[], fresh: boolean) => void

const KEY = 'khushnuma-quote-1'
const listeners = new Set<Listener>()
let list: QuoteItem[] | null = null

function read(): QuoteItem[] {
  try {
    const q = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return Array.isArray(q) ? q.filter((x) => x && x.id && x.name) : []
  } catch {
    return [] // no storage in this browser, or something else wrote there
  }
}
const now = (): QuoteItem[] => (list ??= read())
function store(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(now()))
  } catch {
    // the list lasts as long as the page
  }
}
const tell = (fresh = false): void => listeners.forEach((f) => f(now(), fresh))
function change(next: QuoteItem[], fresh = false): void {
  list = next
  store()
  tell(fresh)
}

export const quote = {
  list: (): QuoteItem[] => now().slice(),
  has: (id: string): boolean => now().some((q) => q.id === id),
  add(q: QuoteItem): void {
    const i = now().findIndex((x) => x.id === q.id)
    change(i < 0 ? [...now(), q] : now().map((x, k) => (k === i ? { ...x, ...q } : x)), i < 0)
  },
  drop(id: string): void {
    change(now().filter((q) => q.id !== id))
  },
  amount(id: string, text: string): void {
    const q = now().find((x) => x.id === id)
    if (!q) return
    q.amount = text.trim().slice(0, 40)
    store() // nobody has to be told: it is written in the field itself
  },
  empty(): void {
    change([])
  },
  /** the list as lines of a message */
  text: (): string =>
    now()
      .map((q, i) => `${i + 1}. ${q.name}${q.choice ? ': ' + q.choice : ''}${q.amount ? ' (' + q.amount + ')' : ''}`)
      .join('\n'),
  /** f is called now and after every change. Gives back a function that ends it */
  on(f: Listener): () => void {
    listeners.add(f)
    f(now(), false)
    return () => void listeners.delete(f)
  },
  /** another tab may have changed it, or the page comes back from the memory of the browser */
  reload(): void {
    list = read()
    tell()
  },
  key: KEY,
}
