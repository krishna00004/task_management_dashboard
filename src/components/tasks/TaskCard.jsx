import { CalendarDays } from 'lucide-react';
import PriorityBadge from '../common/PriorityBadge.jsx';
import Avatar from '../common/Avatar.jsx';
import { formatDate, isOverdue } from '../../utils/helpers.js';

// Pure display component (also reused inside the drag overlay)
export default function TaskCard({ task, onClick, dragging }) {
  const late = isOverdue(task);
  return (
    <div onClick={onClick} className={`card cursor-grab p-4 transition hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing ${dragging ? 'opacity-40' : ''}`}>
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="truncate text-xs font-medium text-indigo-600 dark:text-indigo-400">{task.project}</span>
        <PriorityBadge priority={task.priority} />
      </div>
      <h4 className="text-sm font-semibold leading-snug">{task.title}</h4>
      <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{task.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {task.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">#{tag}</span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className={`flex items-center gap-1 text-xs ${late ? 'font-medium text-rose-600' : 'text-slate-500'}`}>
          <CalendarDays size={13} />{formatDate(task.dueDate)}{late && ' · Overdue'}
        </span>
        <Avatar id={task.assigneeId} />
      </div>
    </div>
  );
}
