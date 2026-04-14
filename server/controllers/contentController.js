const db = require('../config/database')
const { getExtractor } = require('../services/extractors')

exports.submitText = async (req, res) => {
  try {
    const { text } = req.body
    if (!text || text.trim().length < 50) {
      return res.status(400).json({ error: 'Le texte doit contenir au moins 50 caractères' })
    }

    const result = db.prepare(
      'INSERT INTO contents (user_id, source_type, source_value, extracted_text, status) VALUES (?, ?, ?, ?, ?)'
    ).run(req.user.id, 'text', text.substring(0, 200), text, 'pending')

    const content = db.prepare('SELECT * FROM contents WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json({ content })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la soumission' })
  }
}

exports.submitUrl = async (req, res) => {
  try {
    const { url } = req.body
    if (!url) return res.status(400).json({ error: 'URL requise' })

    const extractor = getExtractor('url')
    const extracted = await extractor.extract(url)

    if (!extracted.text || extracted.text.length < 50) {
      return res.status(400).json({ error: 'Contenu insuffisant extrait de cette URL' })
    }

    const result = db.prepare(
      'INSERT INTO contents (user_id, title, source_type, source_value, extracted_text, status) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(req.user.id, extracted.title || '', 'url', url, extracted.text, 'pending')

    const content = db.prepare('SELECT * FROM contents WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json({ content })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de l\'extraction de l\'URL' })
  }
}

exports.submitPdf = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Fichier PDF requis' })

    const extractor = getExtractor('pdf')
    const extracted = await extractor.extract(req.file.buffer)

    if (!extracted.text || extracted.text.length < 50) {
      return res.status(400).json({ error: 'Contenu insuffisant dans le PDF' })
    }

    const result = db.prepare(
      'INSERT INTO contents (user_id, title, source_type, source_value, extracted_text, status) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(req.user.id, extracted.title || req.file.originalname, 'pdf', req.file.originalname, extracted.text, 'pending')

    const content = db.prepare('SELECT * FROM contents WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json({ content })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors du traitement du PDF' })
  }
}

exports.submitYoutube = async (req, res) => {
  try {
    const { url } = req.body
    if (!url) return res.status(400).json({ error: 'URL YouTube requise' })

    const extractor = getExtractor('youtube')
    const extracted = await extractor.extract(url)

    if (!extracted.text || extracted.text.length < 50) {
      return res.status(400).json({ error: 'Impossible d\'extraire la transcription de cette vidéo' })
    }

    const result = db.prepare(
      'INSERT INTO contents (user_id, title, source_type, source_value, extracted_text, status) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(req.user.id, extracted.title || '', 'youtube', url, extracted.text, 'pending')

    const content = db.prepare('SELECT * FROM contents WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json({ content })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de l\'extraction YouTube' })
  }
}
