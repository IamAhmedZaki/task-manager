const express = require('express');
const { register, login, getMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');
const { validateRegister, validateLogin } = require('../middleware/validate.middleware');

const router = express.Router();

router.post('/auth/register', validateRegister, register);
router.post('/auth/login', validateLogin, login);
router.get('/auth/me', protect, getMe);

module.exports = router;