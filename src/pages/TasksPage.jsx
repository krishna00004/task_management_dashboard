import { X } from 'lucide-react';
import { useApp, DEFAULT_FILTERS } from '../context/AppContext.jsx';
import { TEAM } from '../data/seed.js';
import { STATUSES, PRIORITIES } from '../utils/helpers.js';
import useFilteredTasks from '../hooks/useFilteredTasks.js';
import FilterDropdown from '../components/common/FilterDropdown.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import TaskBoard from '../components/tasks/TaskBoard.jsx';

export default function TasksPage() {
  const { filters, setFilters } = useApp();
  const tasks = useFilteredTasks();
  const set = (key) => (value) => setFilters({ ...filters, [key]: value });
  const all = (label) => ({ value: 'all', label });

  return (
    <div className="space-y-5">
      <div><h1 className="text-2xl font-bold">My Tasks</h1><p className="text-sm text-slate-500">Drag cards between columns to update their status. {tasks.length} task(s) shown.</p></div>
      <div className="card grid grid-cols-2 gap-3 p-4 md:grid-cols-3 xl:grid-cols-7">
        <div className="col-span-2 md:col-span-3 xl:col-span-2 xl:self-end"><SearchBar value={filters.search} onChange={set('search')} /></div>
        <FilterDropdown label="Priority" value={filters.priority} onChange={set('priority')} options={[all('All'), ...PRIORITIES.map((p) => ({ value: p, label: p }))]} />
        <FilterDropdown label="Status" value={filters.status} onChange={set('status')} options={[all('All'), ...STATUSES.map((s) => ({ value: s.id, label: s.label }))]} />
        <FilterDropdown label="Due" value={filters.due} onChange={set('due')} options={[all('Any time'), { value: 'overdue', label: 'Overdue' }, { value: 'today', label: 'Today' }, { value: 'week', label: 'Next 7 days' }]} />
        <FilterDropdown label="Assignee" value={filters.assignee} onChange={set('assignee')} options={[all('Everyone'), ...TEAM.map((u) => ({ value: u.id, label: u.name }))]} />
        <FilterDropdown label="Sort" value={filters.sort} onChange={set('sort')} options={[{ value: 'newest', label: 'Newest first' }, { value: 'oldest', label: 'Oldest first' }]} />
        <button className="btn-ghost col-span-2 md:col-span-3 xl:hidden" onClick={() => setFilters(DEFAULT_FILTERS)}><X size={14} />Clear filters</button>
      </div>
      <button className="hidden text-xs font-medium text-indigo-600 xl:block" onClick={() => setFilters(DEFAULT_FILTERS)}>Clear all filters</button>
      <TaskBoard tasks={tasks} />
    </div>
  );
}
