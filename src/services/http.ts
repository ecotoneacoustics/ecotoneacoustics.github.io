/* Asking a server for data. Everything that talks to an API goes through here, so that errors, waiting times and caching are handled in one place. */

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly url: string,
  ) {
    super(`${status} from ${url}`)
    this.name = 'HttpError'
  }
}
export interface RequestOptions {
  /** seconds after which Next.js asks again in the background */
  revalidate?: number
  /** names under which the answer can be thrown away: revalidateTag('projects') */
  tags?: string[]
  /** milliseconds to wait for an answer */
  timeout?: number
  headers?: Record<string, string>
}

export async function getJson<T>(
  url: string,
  { revalidate = 3600, tags, timeout = 10_000, headers }: RequestOptions = {},
): Promise<T> {
  const answer = await fetch(url, {
    headers: { accept: 'application/json', ...headers },
    signal: AbortSignal.timeout(timeout),
    next: { revalidate, ...(tags && { tags }) },
  })
  if (!answer.ok) throw new HttpError(answer.status, url)
  return (await answer.json()) as T
}
