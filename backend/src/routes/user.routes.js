const express = require('express');
const { getAllUsers } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/role.middleware');

const router = express.Router();

router.get('/users', protect, requireAdmin, getAllUsers);

module.exports = router;