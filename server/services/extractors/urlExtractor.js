const axios = require('axios')
const cheerio = require('cheerio')

class UrlExtractor {
  async extract(url) {
    const { data } = await axios.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RepurposeAI/1.0)' },
      timeout: 10000
    })
    const $ = cheerio.load(data)

    $('script, style, nav, footer, header, aside, .sidebar, .menu, .ad, .advertisement').remove()

    const title = $('title').text().trim() || $('h1').first().text().trim()

    let text = ''
    const selectors = ['article', '[role="main"]', 'main', '.post-content', '.entry-content', '.article-body', 'body']
    for (const sel of selectors) {
      const content = $(sel).first().text()
      if (content && content.trim().length > 100) {
        text = content
        break
      }
    }

    text = text.replace(/\s+/g, ' ').trim()

    return { text, title }
  }
}

module.exports = UrlExtractor
