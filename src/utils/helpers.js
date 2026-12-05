// Board columns (id is stored on each task as "status")
export const STATUSES = [
  { id: 'todo', label: 'To Do', dot: 'bg-slate-400' },
  { id: 'progress', label: 'In Progress', dot: 'bg-blue-500' },
  { id: 'review', label: 'In Review', dot: 'bg-amber-500' },
  { id: 'done', label: 'Completed', dot: 'bg-emerald-500' },
];
export const PRIORITIES = ['Low', 'Medium', 'High'];
export const statusLabel = (id) => STATUSES.find((s) => s.id === id)?.label || id;

// Dates are stored as "YYYY-MM-DD" strings (built from LOCAL time to avoid timezone bugs)
export const toISO = (d) => {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
export const today = () => toISO(new Date());
export const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return toISO(d); };
export const formatDate = (s) => new Date(s + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
export const isOverdue = (t) => t.status !== 'done' && t.dueDate < today();

export function timeAgo(ms) {
  const mins = Math.floor((Date.now() - ms) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`;
  return `${Math.floor(mins / 1440)}d ago`;
}

// Applies ALL filters together, then sorts by creation time
export function applyFilters(tasks, f) {
  const t0 = today();
  const weekEnd = addDays(7);
  return tasks
    .filter((t) => {
      if (f.search && !t.title.toLowerCase().includes(f.search.toLowerCase())) return false;
      if (f.priority !== 'all' && t.priority !== f.priority) return false;
      if (f.status !== 'all' && t.status !== f.status) return false;
      if (f.assignee !== 'all' && t.assigneeId !== f.assignee) return false;
      if (f.due === 'overdue' && !isOverdue(t)) return false;
      if (f.due === 'today' && t.dueDate !== t0) return false;
      if (f.due === 'week' && !(t.dueDate >= t0 && t.dueDate <= weekEnd)) return false;
      return true;
    })
    .sort((a, b) => (f.sort === 'newest' ? b.createdAt - a.createdAt : a.createdAt - b.createdAt));
}
