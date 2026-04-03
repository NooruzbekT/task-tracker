const STORAGE_KEY = 'task-tracker-tasks';
const NETWORK_DELAY = 250;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStore(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export async function fetchTasks() {
  await wait(NETWORK_DELAY);
  return readStore();
}

export async function createTask(taskData) {
  await wait(NETWORK_DELAY);
  const tasks = readStore();
  const newTask = { ...taskData, id: Date.now().toString(), tags: taskData.tags || [] };
  writeStore([...tasks, newTask]);
  return newTask;
}

export async function updateTask(task) {
  await wait(NETWORK_DELAY);
  const tasks = readStore();
  const exists = tasks.find(t => t.id === task.id);
  if (!exists) throw new Error(`Task ${task.id} not found`);
  const updated = tasks.map(t => (t.id === task.id ? { ...t, ...task } : t));
  writeStore(updated);
  return { ...exists, ...task };
}

export async function updateTaskStatus(taskId, status) {
  await wait(NETWORK_DELAY);
  const tasks = readStore();
  const task = tasks.find(t => t.id === taskId);
  if (!task) throw new Error(`Task ${taskId} not found`);
  const updated = tasks.map(t => (t.id === taskId ? { ...t, status } : t));
  writeStore(updated);
  return { ...task, status };
}

export async function deleteTask(taskId) {
  await wait(NETWORK_DELAY);
  const tasks = readStore();
  const exists = tasks.find(t => t.id === taskId);
  if (!exists) throw new Error(`Task ${taskId} not found`);
  writeStore(tasks.filter(t => t.id !== taskId));
  return taskId;
}
