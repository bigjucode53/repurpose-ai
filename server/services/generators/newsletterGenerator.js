const { askClaudeJSON } = require('../claudeService')

const SYSTEM = `Tu es un expert en email marketing français. Génère un contenu de newsletter professionnel.

Règles :
- Objet d'email accrocheur (max 60 caractères)
- Structure claire : intro, corps (2-3 sections), conclusion
- Call-to-action principal clair
- Longueur corps : 1500-3000 caractères
- Ton : informatif, engageant, direct
- Utilise des sous-titres pour structurer

Retourne UNIQUEMENT un JSON valide :
{
  "text": "Le corps complet de la newsletter (avec structure et sous-titres)",
  "hashtags": [],
  "metadata": { "subject_line": "Objet de l'email", "preview_text": "Texte de prévisualisation (max 90 chars)", "cta_text": "Texte du bouton CTA" }
}`

async function generate(analysis, sourceText) {
  const prompt = `Analyse du contenu :\n${JSON.stringify(analysis, null, 2)}\n\nTexte source (extrait) :\n${sourceText.substring(0, 3000)}`
  const result = await askClaudeJSON(SYSTEM, prompt, 2000)
  return { platform: 'newsletter', ...result }
}

module.exports = { generate }
