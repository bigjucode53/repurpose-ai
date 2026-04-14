const db = require('../config/database')

exports.list = (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = 20
    const offset = (page - 1) * limit

    const total = db.prepare('SELECT COUNT(*) as count FROM contents WHERE user_id = ?').get(req.user.id).count
    const contents = db.prepare(
      'SELECT * FROM contents WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?'
    ).all(req.user.id, limit, offset)

    res.json({ contents, total, page, pages: Math.ceil(total / limit) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'historique' })
  }
}

exports.detail = (req, res) => {
  try {
    const { contentId } = req.params
    const content = db.prepare('SELECT * FROM contents WHERE id = ? AND user_id = ?').get(contentId, req.user.id)
    if (!content) return res.status(404).json({ error: 'Contenu introuvable' })

    const generations = db.prepare('SELECT * FROM generations WHERE content_id = ? AND user_id = ?').all(content.id, req.user.id)

    res.json({ content, generations })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur' })
  }
}

exports.remove = (req, res) => {
  try {
    const { contentId } = req.params
    const content = db.prepare('SELECT * FROM contents WHERE id = ? AND user_id = ?').get(contentId, req.user.id)
    if (!content) return res.status(404).json({ error: 'Contenu introuvable' })

    db.prepare('DELETE FROM generations WHERE content_id = ?').run(content.id)
    db.prepare('DELETE FROM contents WHERE id = ?').run(content.id)

    res.json({ message: 'Contenu supprimé' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la suppression' })
  }
}
