import localFont from 'next/font/local'

/* A relative of Helvetica for the headings (TeX Gyre Heros, free, see heading-license.txt) and Inter for the texts.
   The names are used in src/styles/site/tokens.css: --head and --body. */

export const heading = localFont({
  src: './heading.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-heading',
  adjustFontFallback: false,
})
export const inter = localFont({
  src: './inter.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
  adjustFontFallback: false,
  preload: false,
})
export const fonts = `${heading.variable} ${inter.variable}`
