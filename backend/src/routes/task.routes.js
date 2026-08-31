const express = require('express');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  assignTask,
  getStats,
} = require('../controllers/task.controller');
const { protect } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/role.middleware');
const { validateTask } = require('../middleware/validate.middleware');

const router = express.Router();

router.post('/tasks', protect, validateTask, createTask);
router.get('/tasks', protect, getTasks);
router.get('/tasks/stats', protect, getStats);
router.get('/tasks/:id', protect, getTaskById);
router.patch('/tasks/:id', protect, updateTask);
router.delete('/tasks/:id', protect, deleteTask);
router.patch('/tasks/:id/assign', protect, requireAdmin, assignTask);

module.exports = router;