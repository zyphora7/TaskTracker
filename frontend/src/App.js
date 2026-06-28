import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './TaskForm';
import TaskCard from './TaskCard';

const API = process.env.REACT_APP_API_URL || '/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    try {
      const res = await axios.get(`${API}/tasks`);
      setTasks(res.data);
    } catch (err) {
      showMessage('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }

  function showMessage(msg) {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  }

  async function handleAddTask(data) {
    try {
      const res = await axios.post(`${API}/tasks`, data);
      setTasks([res.data, ...tasks]);
      setShowForm(false);
      showMessage('Task added!');
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to add task');
    }
  }

  async function handleUpdateTask(data) {
    try {
      const res = await axios.put(`${API}/tasks/${editTask._id}`, data);
      setTasks(tasks.map((t) => (t._id === editTask._id ? res.data : t)));
      setEditTask(null);
      setShowForm(false);
      showMessage('Task updated!');
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to update task');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`${API}/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
      showMessage('Task deleted');
    } catch (err) {
      showMessage('Failed to delete task');
    }
  }

  async function handleStatusChange(id, newStatus) {
    const task = tasks.find((t) => t._id === id);
    try {
      const res = await axios.put(`${API}/tasks/${id}`, { ...task, status: newStatus });
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      showMessage('Failed to update status');
    }
  }

  function handleEdit(task) {
    setEditTask(task);
    setShowForm(true);
  }

  function handleCancelForm() {
    setShowForm(false);
    setEditTask(null);
  }

  const filtered = tasks.filter((t) => {
    const matchStatus = filterStatus === 'all' || t.status === filterStatus;
    const matchPriority = filterPriority === 'all' || t.priority === filterPriority;
    const matchSearch =
      search === '' ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchPriority && matchSearch;
  });

  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <h1>Task Tracker</h1>
        <button
          className="btn-add"
          onClick={() => { setShowForm(true); setEditTask(null); }}
        >
          + Add Task
        </button>
      </div>

      {/* Toast message */}
      {message && <div className="toast">{message}</div>}

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-box">
          <span className="stat-num">{tasks.length}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{todoCount}</span>
          <span className="stat-label">To Do</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{inProgressCount}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat-box">
          <span className="stat-num">{completedCount}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <TaskForm
          onSubmit={editTask ? handleUpdateTask : handleAddTask}
          onCancel={handleCancelForm}
          editTask={editTask}
        />
      )}

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {(filterStatus !== 'all' || filterPriority !== 'all' || search) && (
          <button
            className="btn-clear"
            onClick={() => { setFilterStatus('all'); setFilterPriority('all'); setSearch(''); }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Task List */}
      {loading && <p className="center-text">Loading...</p>}

      {!loading && filtered.length === 0 && (
        <div className="empty-box">
          <p>No tasks found.</p>
          {tasks.length === 0 && (
            <button className="btn-add" onClick={() => setShowForm(true)}>
              Add your first task
            </button>
          )}
        </div>
      )}

      <div className="task-list">
        {filtered.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
