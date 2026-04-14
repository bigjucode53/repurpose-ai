const router = require('express').Router()
const auth = require('../middleware/auth')
const { authLimiter } = require('../middleware/limiter')
const ctrl = require('../controllers/authController')

router.post('/register', authLimiter, ctrl.register)
router.post('/login', authLimiter, ctrl.login)
router.get('/me', auth, ctrl.me)

module.exports = router
