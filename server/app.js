const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const path = require('path')

require('./config/database')

const authRoutes = require('./routes/auth')
const contentRoutes = require('./routes/content')
const generationRoutes = require('./routes/generation')
const historyRoutes = require('./routes/history')

const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json({ limit: '10mb' }))

app.use('/api/repurpose/auth', authRoutes)
app.use('/api/repurpose/content', contentRoutes)
app.use('/api/repurpose/generate', generationRoutes)
app.use('/api/repurpose/generation', generationRoutes)
app.use('/api/repurpose/history', historyRoutes)

// Serve client build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'client', 'dist')))
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'dist', 'index.html'))
  })
}

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Erreur serveur interne' })
})

module.exports = app
