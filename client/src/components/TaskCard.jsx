function TaskCard({ task, onToggle, onDelete }) {
  const isOverdue =
    task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-card-header">
        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
        {isOverdue && <span className="overdue-badge">Overdue</span>}
      </div>
      <h3 className={task.completed ? 'strikethrough' : ''}>{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-meta">
        <span className="task-date">Created {formatDate(task.createdAt)}</span>
        {task.dueDate && (
          <span className={`task-due ${isOverdue ? 'overdue-text' : ''}`}>
            Due {formatDate(task.dueDate)}
          </span>
        )}
      </div>
      <div className="task-actions">
        <button
          className={`btn-toggle ${task.completed ? 'btn-undo' : 'btn-complete'}`}
          onClick={() => onToggle(task._id)}
        >
          {task.completed ? 'Undo' : 'Complete'}
        </button>
        <button className="btn-delete" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
