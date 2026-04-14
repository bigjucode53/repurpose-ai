const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../config/database')

function generateToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

exports.register = async (req, res) => {
  try {
    const { email, password, name, company } = req.body
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, mot de passe et nom requis' })
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email)
    if (existing) return res.status(409).json({ error: 'Cet email est déjà utilisé' })

    const hash = await bcrypt.hash(password, 10)
    const result = db.prepare(
      'INSERT INTO users (email, password, name, company) VALUES (?, ?, ?, ?)'
    ).run(email, hash, name, company || '')

    const token = generateToken(result.lastInsertRowid)
    const user = db.prepare('SELECT id, email, name, company, credits_remaining, plan FROM users WHERE id = ?')
      .get(result.lastInsertRowid)

    res.status(201).json({ token, user })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de l\'inscription' })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' })
    }

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    if (!user) return res.status(401).json({ error: 'Identifiants incorrects' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ error: 'Identifiants incorrects' })

    const token = generateToken(user.id)
    const { password: _, ...safeUser } = user

    res.json({ token, user: safeUser })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la connexion' })
  }
}

exports.me = (req, res) => {
  res.json({ user: req.user })
}
