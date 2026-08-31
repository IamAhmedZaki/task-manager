const taskService = require('../services/task.service');
const Task = require('../models/Task');

const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask({ ...req.body, createdBy: req.user._id });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const result = await taskService.getAllTasks(req.query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    if (!task) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// Normal users can only update their own tasks; admins can update any
const updateTask = async (req, res, next) => {
  try {
    const existing = await Task.findById(req.params.id);
    if (!existing) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    const isOwner = existing.createdBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'ADMIN') {
      const error = new Error('Forbidden: not your task');
      error.statusCode = 403;
      throw error;
    }

    const task = await taskService.updateTask(req.params.id, req.body);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const existing = await Task.findById(req.params.id);
    if (!existing) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    const isOwner = existing.createdBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'ADMIN') {
      const error = new Error('Forbidden: not your task');
      error.statusCode = 403;
      throw error;
    }

    await taskService.deleteTask(req.params.id);
    res.status(200).json({ message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};

// Admin-only: assign a task to any user
const assignTask = async (req, res, next) => {
  try {
    const { assignedTo } = req.body;
    const task = await taskService.updateTask(req.params.id, { assignedTo });
    if (!task) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

const getStats = async (req, res, next) => {
  try {
    const stats = await taskService.getTaskStats();
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask, assignTask, getStats };