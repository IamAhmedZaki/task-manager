import { useState, useEffect } from 'react';
import { userAPI, taskAPI } from '../services/api';
import Loading from '../components/Loading';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [usersRes, tasksRes] = await Promise.all([
        userAPI.getUsers(),
        taskAPI.getTasks({ limit: 100 }),
      ]);
      setUsers(usersRes.data);
      setTasks(tasksRes.data.tasks);
      setLoading(false);
    };
    load();
  }, []); // empty array — runs once on mount only

  const handleAssign = async (taskId, userId) => {
    await taskAPI.assignTask(taskId, userId);
    const { data } = await taskAPI.getTasks({ limit: 100 });
    setTasks(data.tasks);
  };

  const hasUnassigned = tasks.some((t) => !t.assignedTo); // some()
  const highPriorityTask = tasks.find((t) => t.priority === 'high'); // find()

  if (loading) return <Loading />;

  return (
    <div>
      <h2>Admin</h2>
      {hasUnassigned && <p>There are unassigned tasks.</p>}
      {highPriorityTask && <p>Next high priority: {highPriorityTask.title}</p>}

      <h3>Users</h3>
      <ul>
        {users.map((u) => <li key={u._id}>{u.name} — {u.role}</li>)}
      </ul>

      <h3>All Tasks</h3>
      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            {t.title} —
            <select onChange={(e) => handleAssign(t._id, e.target.value)} defaultValue="">
              <option value="" disabled>Assign to...</option>
              {users.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;