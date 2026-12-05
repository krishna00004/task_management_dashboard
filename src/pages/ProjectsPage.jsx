import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { PROJECTS } from '../data/seed.js';
import { isOverdue } from '../utils/helpers.js';

export default function ProjectsPage() {
  const { tasks } = useApp();
  const navigate = useNavigate();
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PROJECTS.map((p) => {
          const list = tasks.filter((t) => t.project === p);
          const done = list.filter((t) => t.status === 'done').length;
          const pct = list.length ? Math.round((done / list.length) * 100) : 0;
          return (
            <div key={p} className="card p-5 transition hover:shadow-md">
              <h3 className="font-semibold">{p}</h3>
              <p className="mt-1 text-xs text-slate-500">{list.length} tasks · {done} done · {list.filter(isOverdue).length} overdue</p>
              <div className="mt-4 h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-500" style={{ width: `${pct}%` }} /></div>
              <p className="mt-1 text-right text-xs text-slate-500">{pct}%</p>
              <button className="btn-ghost mt-3 w-full" onClick={() => navigate('/tasks')}>Open board</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
