import { useState } from 'react';
import { Trash2, Pencil, CalendarDays } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { TEAM, PROJECTS } from '../../data/seed.js';
import { PRIORITIES, STATUSES, addDays, formatDate, statusLabel } from '../../utils/helpers.js';
import Modal from '../common/Modal.jsx';
import PriorityBadge from '../common/PriorityBadge.jsx';
import Avatar from '../common/Avatar.jsx';

// Wrapper: shows nothing unless a modal is requested.
// The "key" remounts the inner component so the form resets each time.
export default function TaskModal() {
  const { modal } = useApp();
  if (!modal) return null;
  return <TaskModalInner key={modal.mode + (modal.task?.id || modal.status || '')} />;
}

function TaskModalInner() {
  const { modal, setModal, addTask, updateTask, deleteTask } = useApp();
  const task = modal.task;
  const close = () => setModal(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errors, setErrors] = useState({});
  // Controlled form state
  const [form, setForm] = useState({
    title: task?.title || '', description: task?.description || '', priority: task?.priority || 'Medium',
    status: task?.status || modal.status || 'todo', assigneeId: task?.assigneeId || 'u1',
    project: task?.project || PROJECTS[0], dueDate: task?.dueDate || addDays(3), tags: (task?.tags || []).join(', '),
  });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // ---------- VIEW MODE ----------
  if (modal.mode === 'view') {
    const member = TEAM.find((u) => u.id === task.assigneeId);
    return (
      <Modal title="Task details" onClose={close}>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <PriorityBadge priority={task.priority} />
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold dark:bg-slate-800">{statusLabel(task.status)}</span>
        </div>
        <h3 className="text-xl font-semibold">{task.title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{task.description || 'No description.'}</p>
        <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
          <div><dt className="text-xs text-slate-400">Project</dt><dd className="font-medium">{task.project}</dd></div>
          <div><dt className="text-xs text-slate-400">Due date</dt><dd className="flex items-center gap-1 font-medium"><CalendarDays size={14} />{formatDate(task.dueDate)}</dd></div>
          <div><dt className="text-xs text-slate-400">Assignee</dt><dd className="flex items-center gap-2 font-medium"><Avatar id={task.assigneeId} />{member?.name}</dd></div>
          <div><dt className="text-xs text-slate-400">Tags</dt><dd>{task.tags.length ? task.tags.map((t) => `#${t}`).join(' ') : '—'}</dd></div>
        </dl>
        <div className="mt-6 flex justify-between gap-2">
          {confirmDelete ? (
            <div className="flex items-center gap-2">
              <button className="btn bg-rose-600 text-white hover:bg-rose-700" onClick={() => { deleteTask(task.id); close(); }}>Confirm delete</button>
              <button className="btn-ghost" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          ) : (
            <button className="btn-ghost text-rose-600" onClick={() => setConfirmDelete(true)}><Trash2 size={15} />Delete</button>
          )}
          <button className="btn-primary" onClick={() => setModal({ mode: 'edit', task })}><Pencil size={15} />Edit</button>
        </div>
      </Modal>
    );
  }

  // ---------- CREATE / EDIT MODE ----------
  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.title.trim()) err.title = 'Title is required';
    else if (form.title.length > 80) err.title = 'Title must be 80 characters or less';
    if (!form.dueDate) err.dueDate = 'Due date is required';
    setErrors(err);
    if (Object.keys(err).length) return; // stop if invalid
    const data = { ...form, title: form.title.trim(), description: form.description.trim(),
      tags: form.tags.split(',').map((t) => t.trim().replace(/^#/, '')).filter(Boolean) };
    if (modal.mode === 'edit') updateTask(task.id, data); else addTask(data);
    close();
  };

  return (
    <Modal title={modal.mode === 'edit' ? 'Edit task' : 'Create task'} onClose={close}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div>
          <label className="mb-1 block text-sm font-medium">Title *</label>
          <input className="input" value={form.title} onChange={set('title')} placeholder="e.g. Design onboarding screen" autoFocus />
          {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Description</label>
          <textarea className="input" rows={3} value={form.description} onChange={set('description')} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select label="Priority" value={form.priority} onChange={set('priority')} options={PRIORITIES.map((p) => [p, p])} />
          <Select label="Status" value={form.status} onChange={set('status')} options={STATUSES.map((s) => [s.id, s.label])} />
          <Select label="Assignee" value={form.assigneeId} onChange={set('assigneeId')} options={TEAM.map((u) => [u.id, u.name])} />
          <Select label="Project" value={form.project} onChange={set('project')} options={PROJECTS.map((p) => [p, p])} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Due date *</label>
            <input type="date" className="input" value={form.dueDate} onChange={set('dueDate')} />
            {errors.dueDate && <p className="mt-1 text-xs text-rose-600">{errors.dueDate}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Tags</label>
            <input className="input" value={form.tags} onChange={set('tags')} placeholder="design, bug" />
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-ghost" onClick={close}>Cancel</button>
          <button type="submit" className="btn-primary">{modal.mode === 'edit' ? 'Save changes' : 'Create task'}</button>
        </div>
      </form>
    </Modal>
  );
}

// Small labelled select used by the form. options = [[value, label], ...]
function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <select className="input" value={value} onChange={onChange}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
    </div>
  );
}
