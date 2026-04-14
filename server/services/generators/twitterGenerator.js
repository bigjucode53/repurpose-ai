const { askClaudeJSON } = require('../claudeService')

const SYSTEM = `Tu es un expert Twitter/X français. Génère un tweet percutant.

Règles :
- Maximum 280 caractères (STRICT - compte chaque caractère)
- Percutant, direct, mémorable
- 1-3 hashtags intégrés dans le tweet
- Peut inclure 1-2 emojis
- Ton : impactant, concis

Retourne UNIQUEMENT un JSON valide :
{
  "text": "Le tweet complet (max 280 chars, hashtags inclus)",
  "hashtags": ["hashtag1", "hashtag2"],
  "metadata": { "character_count": 0, "thread_suggestion": "idée de thread si pertinent" }
}`

async function generate(analysis, sourceText) {
  const prompt = `Analyse du contenu :\n${JSON.stringify(analysis, null, 2)}\n\nTexte source (extrait) :\n${sourceText.substring(0, 3000)}`
  const result = await askClaudeJSON(SYSTEM, prompt, 500)
  return { platform: 'twitter', ...result }
}

module.exports = { generate }
