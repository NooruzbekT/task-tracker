import React, { useState, useCallback } from 'react';
import { useTasks } from '../context/TaskContext';
import { useFilters } from '../context/FilterContext';
import { useNotifications } from '../context/NotificationContext';
import TaskTable from '../components/TaskTable';
import TaskDialog from '../components/TaskDialog';
import DeleteModal from '../components/DeleteModal';
import './Tasks.css';

function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, updateTaskStatus } = useTasks();
  const { filterStatus, filterCategory, sortField, sortOrder, handleSort, handleFilterStatus, handleFilterCategory } = useFilters();
  const { addNotification } = useNotifications();

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  // Задача 9: useCallback для обработчиков
  const handleAddTask = useCallback((data) => {
    addTask(data);
    setShowAddDialog(false);
    addNotification('Task added successfully!');
  }, [addTask, addNotification]);

  const handleUpdateTask = useCallback((data) => {
    updateTask(data);
    setEditingTask(null);
    addNotification('Task updated!');
  }, [updateTask, addNotification]);

  const handleDeleteTask = useCallback(() => {
    deleteTask(deletingTaskId);
    setDeletingTaskId(null);
    addNotification('Task deleted.', 'info');
  }, [deleteTask, deletingTaskId, addNotification]);

  const handleOpenAdd = useCallback(() => setShowAddDialog(true), []);
  const handleCloseAdd = useCallback(() => setShowAddDialog(false), []);
  const handleCloseEdit = useCallback(() => setEditingTask(null), []);
  const handleCancelDelete = useCallback(() => setDeletingTaskId(null), []);

  const taskToDelete = tasks.find(t => t.id === deletingTaskId);

  return (
    <div className="page-container">
      <div className="tasks-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Manage and track all tasks</p>
        </div>
        <button className="add-button" onClick={handleOpenAdd}>
          + Add New Task
        </button>
      </div>

      <TaskTable
        tasks={tasks}
        filterStatus={filterStatus}
        filterCategory={filterCategory}
        sortField={sortField}
        sortOrder={sortOrder}
        onFilterStatus={handleFilterStatus}
        onFilterCategory={handleFilterCategory}
        onSort={handleSort}
        onStatusChange={updateTaskStatus}
        onEdit={setEditingTask}
        onDelete={setDeletingTaskId}
      />

      {showAddDialog && (
        <TaskDialog
          title="Add New Task"
          onClose={handleCloseAdd}
          onSave={handleAddTask}
        />
      )}

      {editingTask && (
        <TaskDialog
          title="Edit Task"
          task={editingTask}
          onClose={handleCloseEdit}
          onSave={handleUpdateTask}
        />
      )}

      {deletingTaskId && (
        <DeleteModal
          task={taskToDelete}
          onConfirm={handleDeleteTask}
          onCancel={handleCancelDelete}
        />
      )}
    </div>
  );
}

export default Tasks;
