const { askClaudeJSON } = require('../claudeService')

const SYSTEM = `Tu es un expert Facebook français. Génère un post Facebook engageant.

Règles :
- Accroche émotionnelle ou question en ouverture
- Storytelling ou format lisible
- Call-to-action clair (réaction, commentaire, partage)
- Longueur : 300-1000 caractères
- 2-5 hashtags
- Ton : chaleureux, communautaire, accessible
- Peut poser une question à l'audience

Retourne UNIQUEMENT un JSON valide :
{
  "text": "Le post Facebook complet",
  "hashtags": ["hashtag1", "hashtag2"],
  "metadata": { "suggested_format": "texte|photo|vidéo|lien", "engagement_hook": "type d'engagement visé" }
}`

async function generate(analysis, sourceText) {
  const prompt = `Analyse du contenu :\n${JSON.stringify(analysis, null, 2)}\n\nTexte source (extrait) :\n${sourceText.substring(0, 3000)}`
  const result = await askClaudeJSON(SYSTEM, prompt, 1000)
  return { platform: 'facebook', ...result }
}

module.exports = { generate }
