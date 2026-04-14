const { askClaudeJSON } = require('../claudeService')

const SYSTEM = `Tu es un expert TikTok français. Génère un script de vidéo courte TikTok.

Règles :
- Hook dans les 3 premières secondes (phrase choc)
- Script structuré : Hook → Contenu → CTA
- Durée estimée : 30-60 secondes
- Langage oral, dynamique, jeune
- Caption courte pour accompagner la vidéo
- 5-10 hashtags trending + niches
- Ton : énergique, authentique, divertissant

Retourne UNIQUEMENT un JSON valide :
{
  "text": "Script complet de la vidéo (avec indications [HOOK], [CONTENU], [CTA])",
  "hashtags": ["hashtag1", "hashtag2"],
  "metadata": { "caption": "Caption courte pour la vidéo", "estimated_duration": "30-60s", "trending_sound_suggestion": "suggestion" }
}`

async function generate(analysis, sourceText) {
  const prompt = `Analyse du contenu :\n${JSON.stringify(analysis, null, 2)}\n\nTexte source (extrait) :\n${sourceText.substring(0, 3000)}`
  const result = await askClaudeJSON(SYSTEM, prompt, 1500)
  return { platform: 'tiktok', ...result }
}

module.exports = { generate }
