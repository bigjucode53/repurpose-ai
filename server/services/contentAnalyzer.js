const { askClaudeJSON } = require('./claudeService')

const SYSTEM_PROMPT = `Tu es un expert en analyse de contenu marketing. Analyse le texte fourni et retourne un JSON structuré.

Retourne UNIQUEMENT un JSON valide avec cette structure exacte :
{
  "title": "Titre concis de l'article (max 80 caractères)",
  "tone": "professionnel|décontracté|informatif|inspirant|technique|humoristique",
  "topics": ["sujet1", "sujet2", "sujet3"],
  "key_points": ["point clé 1", "point clé 2", "point clé 3", "point clé 4", "point clé 5"],
  "keywords": ["mot1", "mot2", "mot3", "mot4", "mot5"],
  "summary": "Résumé en 2-3 phrases du contenu principal",
  "target_audience": "Description de l'audience cible"
}`

async function analyzeContent(text) {
  const truncated = text.substring(0, 5000)
  return await askClaudeJSON(SYSTEM_PROMPT, truncated, 1000)
}

module.exports = { analyzeContent }
