import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../services/api';
import TaskList from '../components/TaskList';
import TaskFilters from '../components/TaskFilters';
import TaskStats from '../components/TaskStats';
import TaskForm from '../components/TaskForm';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch tasks and stats concurrently — one doesn't depend on the other
      const [tasksResult, statsResult] = await Promise.allSettled([
        taskAPI.getTasks({ ...filters, page: pagination.page, limit: pagination.limit }),
        taskAPI.getStats(),
      ]);

      if (tasksResult.status === 'fulfilled') {
        setTasks(tasksResult.value.data.tasks);
        setPagination(tasksResult.value.data.pagination);
      } else {
        setError('Failed to load tasks');
      }

      if (statsResult.status === 'fulfilled') {
        setStats(statsResult.value.data);
      }
    } catch (err) {
      setError('Something went wrong loading the dashboard');
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page, pagination.limit]);

  // Runs on mount, and again whenever loadDashboard's dependencies change
  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, page: 1 })); // reset to page 1 on filter change
  };

  const handleCreate = async (data) => {
    await taskAPI.createTask(data);
    setShowForm(false);
    loadDashboard();
  };

  const handleUpdate = async (data) => {
    await taskAPI.updateTask(editingTask._id, data);
    setEditingTask(null);
    loadDashboard();
  };

  const handleDelete = async (id) => {
    await taskAPI.deleteTask(id);
    loadDashboard();
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <TaskStats stats={stats} />
      <TaskFilters filters={filters} onChange={handleFilterChange} />
      <button onClick={() => setShowForm(true)}>New Task</button>

      {(showForm || editingTask) && (
        <TaskForm
          initialData={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={() => { setShowForm(false); setEditingTask(null); }}
        />
      )}

      <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={handleDelete} />

      <div className="pagination">
        <button disabled={pagination.page <= 1} onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}>
          Prev
        </button>
        <span>Page {pagination.page} of {pagination.totalPages}</span>
        <button disabled={pagination.page >= pagination.totalPages} onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Dashboard;