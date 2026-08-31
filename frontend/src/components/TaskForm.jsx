import { useState } from 'react';

const TaskForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(
    initialData || { title: '', description: '', priority: 'medium', status: 'todo' }
  );
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target; // destructuring
    setFormData({ ...formData, [name]: value }); // spread — never mutate state directly
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }
    setError('');
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <ErrorMessage message={error} />}
      <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
      <select name="priority" value={formData.priority} onChange={handleChange}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};

export default TaskForm;