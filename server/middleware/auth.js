const jwt = require('jsonwebtoken')
const db = require('../config/database')

function auth(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token manquant' })
  }

  try {
    const token = header.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = db.prepare('SELECT id, email, name, company, credits_remaining, plan FROM users WHERE id = ?').get(decoded.userId)
    if (!user) return res.status(401).json({ error: 'Utilisateur introuvable' })
    req.user = user
    next()
  } catch {
    res.status(401).json({ error: 'Token invalide' })
  }
}

module.exports = auth
