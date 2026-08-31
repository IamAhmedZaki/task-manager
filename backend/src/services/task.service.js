const Task = require('../models/Task');

const createTask = (data) => Task.create(data);

const getAllTasks = async (queryParams) => {
  const { status, priority, assignedTo, search, page = 1, limit = 10, sort = '-createdAt' } = queryParams;

  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (assignedTo) filter.assignedTo = assignedTo;
  if (search) {
    const regex = new RegExp(search, 'i');
    filter.$or = [{ title: regex }, { description: regex }];
  }

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
  const skip = (pageNum - 1) * limitNum;

  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort(sort)
      .skip(skip)
      .limit(limitNum),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  };
};

const getTaskById = (id) =>
  Task.findById(id).populate('createdBy', 'name email').populate('assignedTo', 'name email');

const updateTask = (id, updates) =>
  Task.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

const deleteTask = (id) => Task.findByIdAndDelete(id);

const getTaskStats = async () => {
  const stats = await Task.aggregate([
    { $match: {} },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const result = { total: 0, todo: 0, inProgress: 0, completed: 0 };
  stats.forEach((s) => {
    result.total += s.count;
    if (s._id === 'todo') result.todo = s.count;
    if (s._id === 'in-progress') result.inProgress = s.count;
    if (s._id === 'completed') result.completed = s.count;
  });

  return result;
};

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask, getTaskStats };