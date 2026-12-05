import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Bell, Sun, Moon, Plus, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { isOverdue, formatDate } from '../../utils/helpers.js';
import SearchBar from '../common/SearchBar.jsx';
import Avatar from '../common/Avatar.jsx';

export default function Navbar({ onMenu }) {
  const { user, dark, setDark, filters, setFilters, setModal, logout, tasks } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(null); // which dropdown is open: 'bell' | 'user' | null
  const overdue = tasks.filter(isOverdue);

  // Typing in the search box filters the board, so jump to the board page
  const handleSearch = (value) => {
    setFilters((f) => ({ ...f, search: value }));
    if (pathname !== '/tasks') navigate('/tasks');
  };
  const toggle = (name) => setOpen(open === name ? null : name);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-slate-200 bg-white/80 px-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 sm:gap-3 sm:px-6">
      {/* Invisible layer: clicking anywhere outside closes the open dropdown */}
      {open && <div className="fixed inset-0" onClick={() => setOpen(null)} />}
      <button className="icon-btn lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button>
      <div className="min-w-0 max-w-md flex-1"><SearchBar value={filters.search} onChange={handleSearch} /></div>
      <div className="relative ml-auto flex items-center gap-1 sm:gap-2">
        <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>

        <div className="relative">
          <button className="icon-btn relative" onClick={() => toggle('bell')} aria-label="Notifications">
            <Bell size={18} />
            {overdue.length > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />}
          </button>
          {open === 'bell' && (
            <div className="card fixed right-3 top-16 z-30 mt-1 w-72 max-w-[calc(100vw-1.5rem)] p-3 sm:absolute sm:right-0 sm:top-full">
              <p className="mb-2 text-sm font-semibold">Notifications</p>
              {overdue.length === 0 && <p className="text-sm text-slate-500">You're all caught up 🎉</p>}
              {overdue.slice(0, 5).map((t) => (
                <p key={t.id} className="border-t border-slate-100 py-2 text-xs dark:border-slate-800">
                  <span className="font-medium text-rose-600">Overdue:</span> {t.title} <span className="text-slate-400">(due {formatDate(t.dueDate)})</span>
                </p>
              ))}
            </div>
          )}
        </div>

        <button className="btn-primary px-3 sm:px-4" onClick={() => setModal({ mode: 'create' })}>
          <Plus size={16} /><span className="hidden sm:inline">Create Task</span>
        </button>

        <div className="relative">
          <button className="flex items-center gap-1 rounded-xl p-1 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => toggle('user')} aria-label="Profile menu">
            <Avatar name={user.name} size="h-8 w-8" /><ChevronDown size={14} className="hidden text-slate-400 sm:block" />
          </button>
          {open === 'user' && (
            <div className="card absolute right-0 top-full z-30 mt-1 w-56 p-2">
              <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                <p className="text-sm font-semibold">{user.name}</p><p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
              <button className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => { setOpen(null); navigate('/settings'); }}><Settings size={15} />Settings</button>
              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10" onClick={logout}><LogOut size={15} />Log out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
