const linkedinGenerator = require('./linkedinGenerator')
const instagramGenerator = require('./instagramGenerator')
const twitterGenerator = require('./twitterGenerator')
const facebookGenerator = require('./facebookGenerator')
const newsletterGenerator = require('./newsletterGenerator')
const tiktokGenerator = require('./tiktokGenerator')

const generators = {
  linkedin: linkedinGenerator,
  instagram: instagramGenerator,
  twitter: twitterGenerator,
  facebook: facebookGenerator,
  newsletter: newsletterGenerator,
  tiktok: tiktokGenerator
}

async function generateAll(analysis, sourceText) {
  const promises = Object.keys(generators).map(platform =>
    generators[platform].generate(analysis, sourceText)
  )
  return Promise.allSettled(promises)
}

async function generateOne(platform, analysis, sourceText) {
  const generator = generators[platform]
  if (!generator) throw new Error(`Plateforme inconnue : ${platform}`)
  return generator.generate(analysis, sourceText)
}

module.exports = { generateAll, generateOne }
