class TextExtractor {
  async extract(text) {
    return { text: text.trim(), title: text.trim().split('\n')[0].substring(0, 100) }
  }
}
module.exports = TextExtractor
