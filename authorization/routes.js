const router = require('express').Router();
const AuthController = require('./controller');
const rateLimit = require('express-rate-limit');

router.post('/signup', AuthController.register);
router.post('/login', rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 4 // só 4 tentativas
}), AuthController.login);
router.post('/forgot', rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5 // só 5 tentativas
}), AuthController.forgot);
router.patch('/recover', AuthController.recover);
module.exports = router