const TaskCard = ({ task, onEdit, onDelete }) => {
  const { title, description, status, priority, assignedTo } = task; // destructuring

  return (
    <div className={`task-card priority-${priority}`}>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="badge">{status}</span>
      <span className="badge">{priority}</span>
      {assignedTo && <p>Assigned to: {assignedTo.name}</p>}
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
};

export default TaskCard;