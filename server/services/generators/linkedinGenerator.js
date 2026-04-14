const { askClaudeJSON } = require('../claudeService')

const SYSTEM = `Tu es un expert LinkedIn français. Génère un post LinkedIn professionnel et engageant.

Règles :
- Commence par un hook percutant (1 ligne qui accroche)
- Structure avec des sauts de ligne pour la lisibilité
- Utilise des emojis avec parcimonie (2-4 max)
- Inclus un call-to-action à la fin
- Longueur : 800-1500 caractères
- Ton : professionnel mais accessible
- Inclus 3-5 hashtags pertinents

Retourne UNIQUEMENT un JSON valide :
{
  "text": "Le post LinkedIn complet",
  "hashtags": ["hashtag1", "hashtag2", "hashtag3"],
  "metadata": { "estimated_reading_time": "30s", "engagement_tip": "conseil" }
}`

async function generate(analysis, sourceText) {
  const prompt = `Analyse du contenu :\n${JSON.stringify(analysis, null, 2)}\n\nTexte source (extrait) :\n${sourceText.substring(0, 3000)}`
  const result = await askClaudeJSON(SYSTEM, prompt, 1500)
  return { platform: 'linkedin', ...result }
}

module.exports = { generate }
