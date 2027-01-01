/* What has to be decided before the first picture of the page, in a small script in the head: is there a script at all (.js), does the black screen with the logo come (.forming),
   and does the landing page play its film (.film). Written as a function and put into the page as text, so that it is checked like all other code. */

/** the landing page plays its film: 3D is there, and the visitor does not want less movement. ?still shows the page with pictures */
export const canPlayFilm = (): boolean =>
  'WebGL2RenderingContext' in window &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !/[?&]still/.test(location.search)

function decide(home: string): void {
  const c = document.documentElement.classList
  c.add('js')
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (location.pathname === home && 'WebGL2RenderingContext' in window && !/[?&]still/.test(location.search))
    c.add('film', 'forming')
  try {
    if (sessionStorage.getItem('khushnuma-open')) return
    sessionStorage.setItem('khushnuma-open', '1') // once in a visit
  } catch {
    // no storage: then on every page
  }
  c.add('forming')
}

/** home: address of the landing page */
export const firstPaintScript = (home: string): string => `(${decide.toString()})(${JSON.stringify(home)})`
