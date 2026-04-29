import { PDFDocument, rgb, StandardFonts, PDFFont, PDFPage } from 'pdf-lib'

const NAVY = rgb(27 / 255, 42 / 255, 74 / 255)
const BLACK = rgb(0.1, 0.1, 0.1)
const GREY = rgb(0.4, 0.4, 0.4)

const MARGIN = 56 // ~20mm at 72dpi
const PAGE_WIDTH = 595 // A4
const PAGE_HEIGHT = 842
const BODY_WIDTH = PAGE_WIDTH - MARGIN * 2
const FONT_SIZE_BODY = 11
const FONT_SIZE_HEADER = 14
const FONT_SIZE_FOOTER = 8
const LINE_HEIGHT = 16

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    const width = font.widthOfTextAtSize(test, fontSize)
    if (width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

export async function generateLetterPDF(letterText: string, submissionId: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const helveticaBold = await doc.embedFont(StandardFonts.HelveticaBold)
  const helvetica = await doc.embedFont(StandardFonts.Helvetica)
  const helveticaOblique = await doc.embedFont(StandardFonts.HelveticaOblique)
  const timesRoman = await doc.embedFont(StandardFonts.TimesRoman)

  const paragraphs = letterText.split('\n')

  let page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT])
  let y = PAGE_HEIGHT - MARGIN
  let pageNum = 1

  const drawHeader = (p: PDFPage) => {
    p.drawText('StopThePlan', {
      x: MARGIN,
      y: PAGE_HEIGHT - 36,
      size: FONT_SIZE_HEADER,
      font: helveticaBold,
      color: NAVY,
    })
    p.drawText('stoptheplan.co.uk', {
      x: PAGE_WIDTH - MARGIN - helvetica.widthOfTextAtSize('stoptheplan.co.uk', 9),
      y: PAGE_HEIGHT - 36,
      size: 9,
      font: helvetica,
      color: GREY,
    })
    p.drawLine({
      start: { x: MARGIN, y: PAGE_HEIGHT - 48 },
      end: { x: PAGE_WIDTH - MARGIN, y: PAGE_HEIGHT - 48 },
      thickness: 1,
      color: NAVY,
    })
  }

  const drawFooter = (p: PDFPage, num: number) => {
    const disclaimer = 'This letter was drafted with AI assistance. Not legal advice — review before submitting.'
    p.drawText(disclaimer, {
      x: MARGIN,
      y: 28,
      size: FONT_SIZE_FOOTER,
      font: helveticaOblique,
      color: GREY,
    })
    const pageLabel = `Page ${num}`
    p.drawText(pageLabel, {
      x: PAGE_WIDTH - MARGIN - helvetica.widthOfTextAtSize(pageLabel, FONT_SIZE_FOOTER),
      y: 28,
      size: FONT_SIZE_FOOTER,
      font: helvetica,
      color: GREY,
    })
  }

  const newPage = () => {
    drawFooter(page, pageNum)
    page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT])
    pageNum++
    drawHeader(page)
    y = PAGE_HEIGHT - 72
    return page
  }

  drawHeader(page)
  y = PAGE_HEIGHT - 72

  for (const para of paragraphs) {
    if (y < MARGIN + 40) newPage()

    if (!para.trim()) {
      y -= LINE_HEIGHT * 0.6
      continue
    }

    const isBold = para.startsWith('**') && para.includes('**', 2)
    const text = isBold ? para.replace(/\*\*/g, '') : para
    const font = isBold ? helveticaBold : timesRoman

    const lines = wrapText(text, font, FONT_SIZE_BODY, BODY_WIDTH)
    for (const line of lines) {
      if (y < MARGIN + 40) newPage()
      page.drawText(line, {
        x: MARGIN,
        y,
        size: FONT_SIZE_BODY,
        font,
        color: isBold ? NAVY : BLACK,
      })
      y -= LINE_HEIGHT
    }
    y -= LINE_HEIGHT * 0.4
  }

  drawFooter(page, pageNum)
  return doc.save()
}
