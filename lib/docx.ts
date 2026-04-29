import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Header,
  Footer,
  PageNumber,
  BorderStyle,
} from 'docx'

export async function generateLetterDOCX(letterText: string): Promise<Buffer> {
  const lines = letterText.split('\n')

  const children: Paragraph[] = []

  for (const line of lines) {
    if (!line.trim()) {
      children.push(new Paragraph({ text: '' }))
      continue
    }

    const isBold = line.startsWith('**') && line.includes('**', 2)
    const text = isBold ? line.replace(/\*\*/g, '') : line

    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: isBold,
            font: 'Georgia',
            size: 22,
            color: isBold ? '1B2A4A' : '1A1A1A',
          }),
        ],
        heading: isBold ? HeadingLevel.HEADING_3 : undefined,
        spacing: { after: isBold ? 120 : 80 },
      })
    )
  }

  const doc = new Document({
    sections: [
      {
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: 'StopThePlan', bold: true, color: '1B2A4A', size: 28 }),
                  new TextRun({ text: '  |  stoptheplan.co.uk', size: 18, color: '888888' }),
                ],
                border: {
                  bottom: { color: '1B2A4A', style: BorderStyle.SINGLE, size: 6 },
                },
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'This letter was drafted with AI assistance. Not legal advice — review before submitting.  |  Page ',
                    size: 16,
                    italics: true,
                    color: '888888',
                  }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '888888' }),
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          }),
        },
        children,
        properties: {
          page: {
            margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 },
          },
        },
      },
    ],
  })

  return Packer.toBuffer(doc)
}
