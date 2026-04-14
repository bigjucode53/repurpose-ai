const router = require('express').Router()
const auth = require('../middleware/auth')
const { generateLimiter } = require('../middleware/limiter')
const ctrl = require('../controllers/generationController')

router.use(auth)

router.post('/:contentId', generateLimiter, ctrl.generateAllPlatforms)
router.post('/:contentId/:platform', generateLimiter, ctrl.regeneratePlatform)
router.put('/:id', ctrl.updateGeneration)

module.exports = router
