/** headings end with a full stop */
export const withStop = (text: string): string => (/[.?!]$/.test(text) ? text : `${text}.`)
