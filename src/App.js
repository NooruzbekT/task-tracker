import React, { useState, useEffect } from 'react';
import './App.css';

import { PRIORITY_ORDER, STORAGE_KEY } from './constants';
import { loadTasksFromStorage } from './utils/taskUtils';

import StatsGrid from './components/StatsGrid';
import TaskTable from './components/TaskTable';
import TaskDialog from './components/TaskDialog';
import DeleteModal from './components/DeleteModal';

function App() {
  const [tasks, setTasks] = useState(loadTasksFromStorage);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortField, setSortField] = useState('none');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks(prev => [...prev, { ...newTask, id: Date.now().toString() }]);
    setShowAddDialog(false);
  };

  const updateTask = (updatedTask) => {
    setTasks(prev => prev.map(t => (t.id === updatedTask.id ? updatedTask : t)));
    setEditingTask(null);
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setDeletingTaskId(null);
  };

  const updateTaskStatus = (taskId, status) => {
    setTasks(prev => prev.map(t => (t.id === taskId ? { ...t, status } : t)));
  };

  const filteredTasks = tasks.filter(task => {
    const statusMatch = filterStatus === 'All' || task.status === filterStatus;
    const categoryMatch = filterCategory === 'All' || task.category === filterCategory;
    return statusMatch && categoryMatch;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortField === 'none') return 0;
    let cmp = 0;
    if (sortField === 'title') cmp = a.title.localeCompare(b.title);
    else if (sortField === 'dueDate') cmp = new Date(a.dueDate) - new Date(b.dueDate);
    else if (sortField === 'priority') cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    return sortOrder === 'asc' ? cmp : -cmp;
  });

  const handleSort = (field) => {
    if (sortField === field) setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortOrder('asc'); }
  };

  const completedCount = tasks.filter(t => t.status === 'Done').length;
  const stats = {
    total: tasks.length,
    completed: completedCount,
    active: tasks.filter(t => t.status !== 'Done').length,
    rate: tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0,
  };

  const taskToDelete = tasks.find(t => t.id === deletingTaskId);

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <div className="header-content">
            <h1 className="title">Task Tracker</h1>
            <p className="subtitle">Manage and track your team's tasks efficiently</p>
          </div>
          <button className="add-button" onClick={() => setShowAddDialog(true)}>
            + Add New Task
          </button>
        </div>

        <StatsGrid stats={stats} />

        <TaskTable
          tasks={tasks}
          sortedTasks={sortedTasks}
          filterStatus={filterStatus}
          filterCategory={filterCategory}
          sortField={sortField}
          onFilterStatus={setFilterStatus}
          onFilterCategory={setFilterCategory}
          onSort={handleSort}
          onStatusChange={updateTaskStatus}
          onEdit={setEditingTask}
          onDelete={setDeletingTaskId}
        />

        {showAddDialog && (
          <TaskDialog
            title="Add New Task"
            onClose={() => setShowAddDialog(false)}
            onSave={addTask}
          />
        )}

        {editingTask && (
          <TaskDialog
            title="Edit Task"
            task={editingTask}
            onClose={() => setEditingTask(null)}
            onSave={updateTask}
          />
        )}

        {deletingTaskId && (
          <DeleteModal
            task={taskToDelete}
            onConfirm={() => deleteTask(deletingTaskId)}
            onCancel={() => setDeletingTaskId(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;