const TextExtractor = require('./textExtractor')
const UrlExtractor = require('./urlExtractor')
const PdfExtractor = require('./pdfExtractor')
const YoutubeExtractor = require('./youtubeExtractor')

const extractors = {
  text: new TextExtractor(),
  url: new UrlExtractor(),
  pdf: new PdfExtractor(),
  youtube: new YoutubeExtractor()
}

function getExtractor(type) {
  const extractor = extractors[type]
  if (!extractor) throw new Error(`Type d'extracteur inconnu : ${type}`)
  return extractor
}

module.exports = { getExtractor }
