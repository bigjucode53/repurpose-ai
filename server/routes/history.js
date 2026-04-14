const router = require('express').Router()
const auth = require('../middleware/auth')
const ctrl = require('../controllers/historyController')

router.use(auth)

router.get('/', ctrl.list)
router.get('/:contentId', ctrl.detail)
router.delete('/:contentId', ctrl.remove)

module.exports = router
