'use server'

export async function extractPdfText(buffer: ArrayBuffer, maxTokens: number): Promise<string> {
  try {
    // Dynamic import to avoid issues with server-side pdfjs
    const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs' as string)

    const loadingTask = pdfjsLib.getDocument({ data: buffer })
    const pdf = await loadingTask.promise
    const numPages = pdf.numPages

    let fullText = ''
    const approxCharsPerToken = 4
    const maxChars = maxTokens * approxCharsPerToken

    for (let i = 1; i <= numPages; i++) {
      if (fullText.length >= maxChars) break
      const page = await pdf.getPage(i)
      const textContent = await page.getTextContent()
      const pageText = textContent.items
        .map((item: { str?: string }) => item.str || '')
        .join(' ')
      fullText += pageText + '\n'
    }

    return fullText.slice(0, maxChars)
  } catch (err) {
    console.error('PDF extraction error:', err)
    return ''
  }
}
