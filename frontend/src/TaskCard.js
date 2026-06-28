import React from 'react';

function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  function getStatusClass(status) {
    if (status === 'completed') return 'status-completed';
    if (status === 'in-progress') return 'status-inprogress';
    return 'status-todo';
  }

  function getPriorityClass(priority) {
    if (priority === 'high') return 'priority-high';
    if (priority === 'low') return 'priority-low';
    return 'priority-medium';
  }

  function formatDate(dateStr) {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function isOverdue(dateStr) {
    if (!dateStr) return false;
    return new Date(dateStr) < new Date() && task.status !== 'completed';
  }

  return (
    <div className={`task-card ${task.status === 'completed' ? 'task-done' : ''}`}>
      <div className="task-card-top">
        <div className="task-badges">
          <span className={`badge ${getStatusClass(task.status)}`}>
            {task.status === 'in-progress' ? 'In Progress' : task.status === 'completed' ? 'Completed' : 'To Do'}
          </span>
          <span className={`badge ${getPriorityClass(task.priority)}`}>
            {task.priority}
          </span>
        </div>
        <div className="task-actions">
          <button className="btn-edit" onClick={() => onEdit(task)}>Edit</button>
          <button className="btn-delete" onClick={() => onDelete(task._id)}>Delete</button>
        </div>
      </div>

      <h3 className={task.status === 'completed' ? 'strikethrough' : ''}>{task.title}</h3>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-card-bottom">
        {task.dueDate && (
          <span className={`due-date ${isOverdue(task.dueDate) ? 'overdue' : ''}`}>
            Due: {formatDate(task.dueDate)} {isOverdue(task.dueDate) ? '(Overdue)' : ''}
          </span>
        )}

        {task.status !== 'completed' && (
          <button
            className="btn-complete"
            onClick={() => onStatusChange(task._id, 'completed')}
          >
            Mark Done
          </button>
        )}
        {task.status === 'completed' && (
          <button
            className="btn-reopen"
            onClick={() => onStatusChange(task._id, 'todo')}
          >
            Reopen
          </button>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
