/* The documents of an enquiry: chosen, or dropped anywhere on the form. What does not fit is explained, never silently left out. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { iconMarkup } from '@/icons/markup'
import { x } from '@/icons/paths'

const MOST = 5,
  ROOM = 7e6,
  KINDS =
    'pdf dwg dxf skp ifc rvt jpg jpeg png webp heic heif gif tif tiff doc docx xls xlsx csv ppt pptx odt ods txt rtf zip'.split(
      ' ',
    )
const size = (n) => (n < 1e3 ? '1 KB' : n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1) + ' MB'),
  kind = (f) => (/\.([a-z0-9]{1,5})$/i.exec(f.name) || [0, ''])[1].toLowerCase()

export interface Paper {
  file: File
  name: string
  size: number
}

// a photo from a phone has 3 to 12 MB. For the enquiry 2400 points are plenty, so it is made smaller here, before it travels
async function lighter(f) {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 1.2e6) return f
  try {
    const img = await createImageBitmap(f, { imageOrientation: 'from-image' }),
      k = Math.min(1, 2400 / Math.max(img.width, img.height)),
      c = document.createElement('canvas')
    c.width = Math.round(img.width * k)
    c.height = Math.round(img.height * k)
    const g = c.getContext('2d')
    g!.fillStyle = '#fff'
    g!.fillRect(0, 0, c.width, c.height)
    g!.drawImage(img, 0, 0, c.width, c.height)
    img.close()
    const b = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.84))
    return b && b.size < f.size * 0.9 ? new File([b], f.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : f
  } catch (e) {
    return f
  }
}

/** the list of documents of the form, as others need it */
export interface Documents {
  list(): Paper[]
  clear(): void
  /** the lines of the list, without the buttons that remove them */
  lines(): HTMLElement[]
}

export function mountDocuments(scope: Scope, form: HTMLFormElement): Documents {
  const box = document.getElementById('papers')!,
    pick = $('[type=file]', box),
    list = $('.papers-list', box),
    note = document.getElementById('wrong-papers')!
  let papers: any[] = []
  const sum = () => papers.reduce((s, p) => s + p.file.size, 0)
  pick.multiple = true

  function row(p, fixed?) {
    const li = document.createElement('li'),
      a = document.createElement('i'),
      n = document.createElement('span'),
      s = document.createElement('small')
    a.textContent = kind(p.file).slice(0, 4)
    a.setAttribute('aria-hidden', 'true')
    n.textContent = p.file.name
    s.textContent = size(p.file.size)
    li.append(a, n, s)
    if (!fixed) {
      const b = document.createElement('button')
      b.type = 'button'
      b.setAttribute('aria-label', `Remove ${p.file.name}`)
      b.innerHTML = iconMarkup(x)
      b.addEventListener('click', () => {
        const i = papers.indexOf(p)
        papers.splice(i, 1)
        note.textContent = ''
        draw()
        ;($$('button', list)[Math.min(i, papers.length - 1)] || pick).focus()
      })
      li.append(b)
    }
    return li
  }
  const draw = () => {
    list.replaceChildren(...papers.map((p) => row(p)))
    list.hidden = !papers.length
  }

  async function add(files) {
    const no: any[] = []
    note.textContent = ''
    box.classList.add('busy')
    for (const f of files) {
      if (papers.some((p) => p.name === f.name && p.size === f.size)) continue
      if (papers.length >= MOST) {
        no.push(`"${f.name}" was not added, because an enquiry takes ${MOST} files. Several files fit into one ZIP.`)
        break
      }
      if (!KINDS.includes(kind(f))) {
        no.push(`"${f.name}" was not added. Please use PDF, DWG, DXF, SKP, photos, Office files or ZIP.`)
        continue
      }
      if (!f.size) {
        no.push(`"${f.name}" was not added, because it is empty.`)
        continue
      }
      const file = await lighter(f)
      if (sum() + file.size > ROOM) {
        no.push(
          `"${f.name}" (${size(file.size)}) was not added, because the documents together may have 7 MB. Send it by WhatsApp or email, or put a link to it into the text.`,
        )
        continue
      }
      papers.push({ file, name: f.name, size: f.size })
    }
    box.classList.remove('busy')
    note.textContent = no.join('\n')
    draw()
  }
  scope.on(pick, 'change', async () => {
    const L = [...pick.files]
    pick.value = ''
    await add(L)
  })
  let over = 0
  const drag = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files') // the whole form takes them, the field shows where they go
  scope.on(form, 'dragenter', (e) => {
    if (drag(e)) {
      e.preventDefault()
      over++
      box.classList.add('over')
    }
  })
  scope.on(form, 'dragover', (e) => {
    if (drag(e)) {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'copy'
    }
  })
  scope.on(form, 'dragleave', (e) => {
    if (drag(e) && --over <= 0) {
      over = 0
      box.classList.remove('over')
    }
  })
  scope.on(form, 'drop', (e) => {
    if (drag(e)) {
      e.preventDefault()
      over = 0
      box.classList.remove('over')
      add([...e.dataTransfer.files])
    }
  })
  for (const n of ['dragover', 'drop'])
    scope.on(window, n, (e) => {
      if (drag(e)) e.preventDefault()
    }) // dropped beside the form: the browser must not leave the page for the file

  draw()
  return {
    list: () => papers,
    clear() {
      papers = []
      draw()
    },
    lines: () => papers.map((p) => row(p, true)),
  }
}
