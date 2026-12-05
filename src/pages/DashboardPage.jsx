import { ListTodo, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { PROJECTS } from '../data/seed.js';
import { STATUSES, isOverdue, formatDate } from '../utils/helpers.js';
import StatCard from '../components/dashboard/StatCard.jsx';
import ActivityFeed from '../components/dashboard/ActivityFeed.jsx';
import PriorityBadge from '../components/common/PriorityBadge.jsx';

export default function DashboardPage() {
  const { tasks, activity, user, setModal } = useApp();
  const count = (s) => tasks.filter((t) => t.status === s).length;
  const done = count('done');
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const upcoming = tasks.filter((t) => t.status !== 'done').sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Welcome back, {user.name.split(' ')[0]} 👋</h1>
        <p className="text-sm text-slate-500">Here's what's happening across your projects.</p></div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Tasks" value={tasks.length} icon={ListTodo} tone="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10" />
        <StatCard label="Completed" value={done} icon={CheckCircle2} tone="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10" />
        <StatCard label="In Progress" value={count('progress')} icon={Clock} tone="bg-blue-50 text-blue-600 dark:bg-blue-500/10" />
        <StatCard label="Overdue" value={tasks.filter(isOverdue).length} icon={AlertTriangle} tone="bg-rose-50 text-rose-600 dark:bg-rose-500/10" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Completion chart: donut (CSS conic-gradient) + bars per column */}
        <section className="card p-5">
          <h2 className="mb-4 font-semibold">Task completion</h2>
          <div className="flex items-center gap-5">
            <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(#6366f1 ${percent * 3.6}deg, #e2e8f0 0)` }}>
              <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-xl font-bold dark:bg-slate-900">{percent}%</div>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              {STATUSES.map((s) => (
                <div key={s.id}>
                  <div className="flex justify-between text-xs"><span>{s.label}</span><span>{count(s.id)}</span></div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800"><div className={`h-full rounded-full ${s.dot}`} style={{ width: `${tasks.length ? (count(s.id) / tasks.length) * 100 : 0}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card p-5 lg:col-span-2">
          <h2 className="mb-4 font-semibold">Upcoming deadlines</h2>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {upcoming.map((t) => (
              <li key={t.id} className="flex cursor-pointer items-center justify-between gap-3 py-2.5 hover:opacity-80" onClick={() => setModal({ mode: 'view', task: t })}>
                <div className="min-w-0"><p className="truncate text-sm font-medium">{t.title}</p><p className="text-xs text-slate-500">{t.project}</p></div>
                <div className="flex shrink-0 items-center gap-3"><PriorityBadge priority={t.priority} />
                  <span className={`text-xs ${isOverdue(t) ? 'font-medium text-rose-600' : 'text-slate-500'}`}>{formatDate(t.dueDate)}</span></div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5 lg:col-span-2">
          <h2 className="mb-4 font-semibold">Project progress</h2>
          <div className="space-y-4">
            {PROJECTS.map((p) => {
              const list = tasks.filter((t) => t.project === p);
              const pct = list.length ? Math.round((list.filter((t) => t.status === 'done').length / list.length) * 100) : 0;
              return (
                <div key={p}><div className="mb-1 flex justify-between text-sm"><span className="font-medium">{p}</span><span className="text-slate-500">{pct}%</span></div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all" style={{ width: `${pct}%` }} /></div></div>
              );
            })}
          </div>
        </section>

        <section className="card p-5"><h2 className="mb-4 font-semibold">Recent activity</h2><ActivityFeed items={activity} /></section>
      </div>
    </div>
  );
}
