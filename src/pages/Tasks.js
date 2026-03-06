import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import StatsGrid from '../components/StatsGrid';
import TaskTable from '../components/TaskTable';
import TaskDialog from '../components/TaskDialog';
import DeleteModal from '../components/DeleteModal';

function Tasks() {
  const {
    showAddDialog,
    setShowAddDialog,
    editingTask,
    setEditingTask,
    deletingTaskId,
    setDeletingTaskId,
    taskToDelete,
    addTask,
    updateTask,
    deleteTask,
  } = useTaskContext();

  return (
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

      <StatsGrid />

      <TaskTable />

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
  );
}

export default Tasks;
