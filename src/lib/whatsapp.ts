/** opens a chat, with a first sentence already written */
export const whatsappLink = (number: string, text?: string): string =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const WHATSAPP_HELLO = 'Hello Khushnuma, I have a question about a room.'
