import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import { TaskProvider } from './context/TaskContext';
import { FilterProvider } from './context/FilterContext';
import { NotificationProvider } from './context/NotificationContext';

import Navbar from './components/Navbar';
import Notification from './components/Notification';

// Задача 10: React.lazy + Suspense — lazy loading страниц
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Tasks     = lazy(() => import('./pages/Tasks'));
const Profile   = lazy(() => import('./pages/Profile'));

function LoadingFallback() {
  return (
    <div className="loading-fallback">
      <div className="loading-spinner" />
    </div>
  );
}

function App() {
  return (
    // Задача 11: разделённые провайдеры — TaskProvider, FilterProvider, NotificationProvider
    <NotificationProvider>
      <TaskProvider>
        <FilterProvider>
          <BrowserRouter>
            <div className="app">
              <Navbar />
              <Notification />
              <main className="main-content">
                <Suspense fallback={<LoadingFallback />}>
                  <Routes>
                    <Route path="/"        element={<Dashboard />} />
                    <Route path="/tasks"   element={<Tasks />} />
                    <Route path="/profile" element={<Profile />} />
                  </Routes>
                </Suspense>
              </main>
            </div>
          </BrowserRouter>
        </FilterProvider>
      </TaskProvider>
    </NotificationProvider>
  );
}

export default App;
