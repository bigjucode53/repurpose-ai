const { askClaudeJSON } = require('../claudeService')

const SYSTEM = `Tu es un expert Instagram français. Génère une caption Instagram engageante.

Règles :
- Commence par une accroche forte
- Utilise des emojis de manière expressive
- Aère avec des sauts de ligne
- Inclus un call-to-action (commentaire, partage, save)
- Longueur : 500-1200 caractères
- 15-25 hashtags pertinents (mélange populaires + niches)
- Ton : inspirant, authentique, visuel

Retourne UNIQUEMENT un JSON valide :
{
  "text": "La caption Instagram complète (sans les hashtags)",
  "hashtags": ["hashtag1", "hashtag2"],
  "metadata": { "suggested_visual": "description d'image suggérée", "best_posting_time": "horaire" }
}`

async function generate(analysis, sourceText) {
  const prompt = `Analyse du contenu :\n${JSON.stringify(analysis, null, 2)}\n\nTexte source (extrait) :\n${sourceText.substring(0, 3000)}`
  const result = await askClaudeJSON(SYSTEM, prompt, 1500)
  return { platform: 'instagram', ...result }
}

module.exports = { generate }
