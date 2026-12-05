import { createContext, useContext, useEffect, useState } from 'react';
import { SEED_TASKS, DEMO_USER } from '../data/seed.js';
import { statusLabel } from '../utils/helpers.js';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

// Safe localStorage read: falls back if the key is missing or corrupted
const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
export const DEFAULT_FILTERS = { search: '', priority: 'all', status: 'all', due: 'all', assignee: 'all', sort: 'newest' };

export function AppProvider({ children }) {
  const [tasks, setTasks] = useState(() => load('tf_tasks', SEED_TASKS));
  const [user, setUser] = useState(() => load('tf_user', null)); // null = logged out
  const [dark, setDark] = useState(() => load('tf_dark', false));
  const [activity, setActivity] = useState(() => load('tf_activity', []));
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [modal, setModal] = useState(null); // { mode: 'create' | 'edit' | 'view', task?, status? }

  // Persist everything whenever it changes
  useEffect(() => localStorage.setItem('tf_tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('tf_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('tf_activity', JSON.stringify(activity)), [activity]);
  useEffect(() => {
    localStorage.setItem('tf_dark', JSON.stringify(dark));
    document.documentElement.classList.toggle('dark', dark); // Tailwind dark mode hook
  }, [dark]);

  // Add an entry to the recent-activity feed (keeps the latest 20)
  const log = (text) =>
    setActivity((a) => [{ id: Date.now() + Math.random(), user: user?.name || 'You', text, time: Date.now() }, ...a].slice(0, 20));

  const addTask = (data) => {
    setTasks((t) => [{ ...data, id: 't' + Date.now(), createdAt: Date.now() }, ...t]);
    log(`created "${data.title}"`);
  };
  const updateTask = (id, data) => {
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, ...data } : x)));
    log(`updated "${data.title}"`);
  };
  const deleteTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    setTasks((t) => t.filter((x) => x.id !== id));
    log(`deleted "${task?.title}"`);
  };
  const moveTask = (id, status) => {
    const task = tasks.find((t) => t.id === id);
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, status } : x)));
    log(`moved "${task?.title}" to ${statusLabel(status)}`);
  };
  const resetData = () => { setTasks(SEED_TASKS); setActivity([]); };

  // Mock auth: only the demo credentials work
  const login = (email, password) => {
    if (email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password) {
      setUser({ name: DEMO_USER.name, email: DEMO_USER.email, role: DEMO_USER.role });
      return true;
    }
    return false;
  };
  const logout = () => setUser(null);

  const value = { tasks, user, setUser, dark, setDark, activity, filters, setFilters, modal, setModal,
    addTask, updateTask, deleteTask, moveTask, resetData, login, logout };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
