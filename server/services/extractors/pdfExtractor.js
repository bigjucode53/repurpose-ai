const pdfParse = require('pdf-parse')

class PdfExtractor {
  async extract(buffer) {
    const data = await pdfParse(buffer)
    const text = data.text.replace(/\s+/g, ' ').trim()
    const title = text.split(/[.\n]/)[0].substring(0, 100)
    return { text, title }
  }
}

module.exports = PdfExtractor
