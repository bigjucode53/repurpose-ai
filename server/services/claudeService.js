const client = require('../config/claude')

const MODEL = 'claude-sonnet-4-20250514'

async function askClaude(systemPrompt, userMessage, maxTokens = 2000) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [{ role: 'user', content: userMessage }]
  })
  return response.content[0].text
}

async function askClaudeJSON(systemPrompt, userMessage, maxTokens = 2000) {
  const raw = await askClaude(systemPrompt, userMessage, maxTokens)
  const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, raw]
  try {
    return JSON.parse(jsonMatch[1].trim())
  } catch {
    return JSON.parse(raw.trim())
  }
}

module.exports = { askClaude, askClaudeJSON, MODEL }
