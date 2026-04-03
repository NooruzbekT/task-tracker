import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../api/mockApi';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api.fetchTasks()
      .then(data  => { if (!cancelled) setTasks(data); })
      .catch(err  => { if (!cancelled) setError(err.message || 'Failed to load tasks'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const addTask = useCallback(async (taskData) => {
    const newTask = await api.createTask(taskData);
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const updateTask = useCallback(async (updatedTask) => {
    const saved = await api.updateTask(updatedTask);
    setTasks(prev => prev.map(t => (t.id === saved.id ? saved : t)));
    return saved;
  }, []);

  const updateTaskStatus = useCallback(async (taskId, status) => {
    const saved = await api.updateTaskStatus(taskId, status);
    setTasks(prev => prev.map(t => (t.id === taskId ? saved : t)));
    return saved;
  }, []);

  const deleteTask = useCallback(async (taskId) => {
    await api.deleteTask(taskId);
    setTasks(prev => prev.filter(t => t.id !== taskId));
  }, []);

  return (
    <TaskContext.Provider value={{
      tasks, loading, error,
      addTask, updateTask, deleteTask, updateTaskStatus,
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}
