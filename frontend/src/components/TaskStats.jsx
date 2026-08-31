const TaskStats = ({ stats }) => {
  if (!stats) return null;
  const { total, todo, inProgress, completed } = stats;

  return (
    <div className="task-stats">
      <div>Total: {total}</div>
      <div>Todo: {todo}</div>
      <div>In Progress: {inProgress}</div>
      <div>Completed: {completed}</div>
    </div>
  );
};

export default TaskStats;