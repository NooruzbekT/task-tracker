import { AVATAR_COLORS, CATEGORY_CLASS_MAP, STORAGE_KEY } from '../constants';

const STORAGE_VERSION = 'v2';
const VERSION_KEY = 'task-tracker-version';

const avatarColorMap = {};
let avatarColorIndex = 0;

export function getAvatarColor(name) {
  if (!avatarColorMap[name]) {
    avatarColorMap[name] = AVATAR_COLORS[avatarColorIndex % AVATAR_COLORS.length];
    avatarColorIndex++;
  }
  return avatarColorMap[name];
}

export function getCategoryClass(category) {
  return CATEGORY_CLASS_MAP[category] || 'category-other';
}

export function loadTasksFromStorage() {
  try {
    // Version check — clear old sample data on upgrade
    const storedVersion = localStorage.getItem(VERSION_KEY);
    if (storedVersion !== STORAGE_VERSION) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(VERSION_KEY, STORAGE_VERSION);
      return [];
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return [];
}

export function saveTasksToStorage(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {}
}

export function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isOverdue(dateStr, status) {
  const today = new Date().toISOString().split('T')[0];
  return dateStr < today && status !== 'Done';
}
