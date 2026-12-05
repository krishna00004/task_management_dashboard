import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, FolderKanban, CalendarDays, Users, Settings, ChevronLeft, Layers, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import Avatar from '../common/Avatar.jsx';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'My Tasks', icon: CheckSquare },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/team', label: 'Team', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle, open, onClose }) {
  const { user } = useApp();
  const hide = collapsed ? 'lg:hidden' : ''; // hide labels when collapsed (desktop only)
  return (
    <>
      {/* Dark backdrop behind the mobile drawer */}
      {open && <div className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-slate-900 ${collapsed ? 'lg:w-20' : 'lg:w-64'} ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 text-white"><Layers size={18} /></span>
            <span className={`text-lg font-bold tracking-tight ${hide}`}>TaskFlow</span>
          </div>
          <button className="icon-btn lg:hidden" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
          <button className={`icon-btn hidden ${collapsed ? '' : 'lg:block'}`} onClick={onToggle} aria-label="Collapse sidebar"><ChevronLeft size={18} /></button>
        </div>
        {collapsed && <button className="icon-btn mx-auto hidden lg:block" onClick={onToggle} aria-label="Expand sidebar"><ChevronLeft size={18} className="rotate-180" /></button>}
        <nav className="mt-2 flex-1 space-y-1 px-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose} title={label}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${collapsed ? 'lg:justify-center' : ''} ${isActive ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'}`}>
              <Icon size={18} className="shrink-0" /><span className={hide}>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className={`m-3 flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800 ${collapsed ? 'lg:justify-center' : ''}`}>
          <Avatar name={user.name} size="h-9 w-9" />
          <div className={`min-w-0 ${hide}`}>
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-slate-500">{user.role}</p>
          </div>
        </div>
      </aside>
    </>
  );
}
