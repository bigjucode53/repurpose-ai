const router = require('express').Router()
const auth = require('../middleware/auth')
const { apiLimiter } = require('../middleware/limiter')
const upload = require('../middleware/multerPdf')
const ctrl = require('../controllers/contentController')

router.use(auth)
router.use(apiLimiter)

router.post('/text', ctrl.submitText)
router.post('/url', ctrl.submitUrl)
router.post('/pdf', upload.single('pdf'), ctrl.submitPdf)
router.post('/youtube', ctrl.submitYoutube)

module.exports = router
