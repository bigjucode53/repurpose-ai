const { YoutubeTranscript } = require('youtube-transcript')

class YoutubeExtractor {
  async extract(url) {
    const videoId = this._extractVideoId(url)
    if (!videoId) throw new Error('URL YouTube invalide')

    const transcript = await YoutubeTranscript.fetchTranscript(videoId)
    const text = transcript.map(t => t.text).join(' ').replace(/\s+/g, ' ').trim()

    return { text, title: '' }
  }

  _extractVideoId(url) {
    const patterns = [
      /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
      /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
    ]
    for (const p of patterns) {
      const match = url.match(p)
      if (match) return match[1]
    }
    return null
  }
}

module.exports = YoutubeExtractor
