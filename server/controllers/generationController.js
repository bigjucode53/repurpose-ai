const db = require('../config/database')
const { analyzeContent } = require('../services/contentAnalyzer')
const { generateAll, generateOne } = require('../services/generators')

exports.generateAllPlatforms = async (req, res) => {
  try {
    const { contentId } = req.params
    const content = db.prepare('SELECT * FROM contents WHERE id = ? AND user_id = ?').get(contentId, req.user.id)
    if (!content) return res.status(404).json({ error: 'Contenu introuvable' })

    if (req.user.credits_remaining < 1) {
      return res.status(403).json({ error: 'Crédits insuffisants' })
    }

    // Step 1: Analyze if not already done
    let analysis = content.analysis_json ? JSON.parse(content.analysis_json) : null
    if (!analysis) {
      analysis = await analyzeContent(content.extracted_text)
      db.prepare('UPDATE contents SET analysis_json = ?, status = ? WHERE id = ?')
        .run(JSON.stringify(analysis), 'analyzed', content.id)
    }

    // Step 2: Generate all 6 platforms in parallel
    const results = await generateAll(analysis, content.extracted_text)

    // Delete previous generations for this content
    db.prepare('DELETE FROM generations WHERE content_id = ? AND user_id = ?').run(content.id, req.user.id)

    // Save generations
    const insertGen = db.prepare(
      'INSERT INTO generations (content_id, user_id, platform, generated_text, hashtags, metadata_json) VALUES (?, ?, ?, ?, ?, ?)'
    )

    const generations = []
    for (const r of results) {
      if (r.status === 'fulfilled' && r.value) {
        const { platform, text, hashtags, metadata } = r.value
        const result = insertGen.run(content.id, req.user.id, platform, text, (hashtags || []).join(' '), JSON.stringify(metadata || {}))
        generations.push({
          id: result.lastInsertRowid,
          content_id: content.id,
          platform,
          generated_text: text,
          hashtags: (hashtags || []).join(' '),
          metadata_json: JSON.stringify(metadata || {}),
          is_edited: 0,
          edited_text: '',
          copied_count: 0
        })
      }
    }

    // Update content status & deduct credits
    db.prepare('UPDATE contents SET status = ?, title = ? WHERE id = ?')
      .run('generated', analysis.title || content.title || 'Sans titre', content.id)
    db.prepare('UPDATE users SET credits_remaining = credits_remaining - 1 WHERE id = ?').run(req.user.id)
    db.prepare('INSERT INTO usage_logs (user_id, action, credits_used, content_id) VALUES (?, ?, ?, ?)')
      .run(req.user.id, 'generate_all', 1, content.id)

    res.json({ generations })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la génération' })
  }
}

exports.regeneratePlatform = async (req, res) => {
  try {
    const { contentId, platform } = req.params
    const content = db.prepare('SELECT * FROM contents WHERE id = ? AND user_id = ?').get(contentId, req.user.id)
    if (!content) return res.status(404).json({ error: 'Contenu introuvable' })

    const analysis = content.analysis_json ? JSON.parse(content.analysis_json) : null
    if (!analysis) return res.status(400).json({ error: 'Contenu non analysé' })

    const result = await generateOne(platform, analysis, content.extracted_text)

    // Upsert generation
    const existing = db.prepare('SELECT id FROM generations WHERE content_id = ? AND user_id = ? AND platform = ?')
      .get(content.id, req.user.id, platform)

    let generation
    if (existing) {
      db.prepare('UPDATE generations SET generated_text = ?, hashtags = ?, metadata_json = ?, is_edited = 0, edited_text = ? WHERE id = ?')
        .run(result.text, (result.hashtags || []).join(' '), JSON.stringify(result.metadata || {}), '', existing.id)
      generation = db.prepare('SELECT * FROM generations WHERE id = ?').get(existing.id)
    } else {
      const ins = db.prepare(
        'INSERT INTO generations (content_id, user_id, platform, generated_text, hashtags, metadata_json) VALUES (?, ?, ?, ?, ?, ?)'
      ).run(content.id, req.user.id, platform, result.text, (result.hashtags || []).join(' '), JSON.stringify(result.metadata || {}))
      generation = db.prepare('SELECT * FROM generations WHERE id = ?').get(ins.lastInsertRowid)
    }

    res.json({ generation })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la regénération' })
  }
}

exports.updateGeneration = (req, res) => {
  try {
    const { id } = req.params
    const { edited_text } = req.body

    const gen = db.prepare('SELECT * FROM generations WHERE id = ? AND user_id = ?').get(id, req.user.id)
    if (!gen) return res.status(404).json({ error: 'Génération introuvable' })

    db.prepare('UPDATE generations SET edited_text = ?, is_edited = 1 WHERE id = ?').run(edited_text, id)
    const generation = db.prepare('SELECT * FROM generations WHERE id = ?').get(id)

    res.json({ generation })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Erreur lors de la mise à jour' })
  }
}
