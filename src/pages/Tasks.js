/**
 модалки управляются через useModal.
 отображение спиннера (loading) и ошибки из TaskContext.
addTask / updateTask / deleteTask — async через API.
 */
import React, { useCallback } from 'react';
import { useTasks } from '../context/TaskContext';
import { useFilters } from '../context/FilterContext';
import { useNotifications } from '../context/NotificationContext';
import { useModal } from '../hooks/useModal';
import TaskTable from '../components/TaskTable';
import TaskDialog from '../components/TaskDialog';
import DeleteModal from '../components/DeleteModal';
import './Tasks.css';

function Tasks() {
  const { tasks, loading, error, addTask, updateTask, deleteTask, updateTaskStatus } = useTasks();
  const { filterStatus, filterCategory, sortField, sortOrder,
          handleSort, handleFilterStatus, handleFilterCategory } = useFilters();
  const { addNotification } = useNotifications();

  // Задача 4: useModal для трёх видов модалок
  const addModal    = useModal();
  const editModal   = useModal();
  const deleteModal = useModal();

  // Задача 7: добавление через API
  const handleAddTask = useCallback(async (data) => {
    try {
      await addTask(data);
      addModal.close();
      addNotification('Task added successfully!');
    } catch {
      addNotification('Failed to add task', 'error');
    }
  }, [addTask, addModal, addNotification]);

  // Задача 7: обновление через API
  const handleUpdateTask = useCallback(async (data) => {
    try {
      await updateTask(data);
      editModal.close();
      addNotification('Task updated!');
    } catch {
      addNotification('Failed to update task', 'error');
    }
  }, [updateTask, editModal, addNotification]);

  // Задача 8: удаление через API
  const handleDeleteTask = useCallback(async () => {
    try {
      await deleteTask(deleteModal.data);
      deleteModal.close();
      addNotification('Task deleted.', 'info');
    } catch {
      addNotification('Failed to delete task', 'error');
    }
  }, [deleteTask, deleteModal, addNotification]);

  const taskToDelete = tasks.find(t => t.id === deleteModal.data);

  // Задача 6: спиннер при загрузке
  if (loading) {
    return (
      <div className="page-container">
        <div className="tasks-loading">
          <div className="loading-spinner" />
          <p>Loading tasks…</p>
        </div>
      </div>
    );
  }

  // Задача 6: сообщение об ошибке
  if (error) {
    return (
      <div className="page-container">
        <div className="tasks-error">
          <p>⚠ {error}</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="tasks-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Manage and track all tasks</p>
        </div>
        <button className="add-button" onClick={() => addModal.open()}>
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
        onEdit={editModal.open}
        onDelete={deleteModal.open}
      />

      {/* Задача 4: useModal.isOpen управляет видимостью */}
      {addModal.isOpen && (
        <TaskDialog
          title="Add New Task"
          onClose={addModal.close}
          onSave={handleAddTask}
        />
      )}

      {editModal.isOpen && (
        <TaskDialog
          title="Edit Task"
          task={editModal.data}
          onClose={editModal.close}
          onSave={handleUpdateTask}
        />
      )}

      {deleteModal.isOpen && (
        <DeleteModal
          task={taskToDelete}
          onConfirm={handleDeleteTask}
          onCancel={deleteModal.close}
        />
      )}
    </div>
  );
}

export default Tasks;
