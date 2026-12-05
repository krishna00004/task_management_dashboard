import { useApp } from '../context/AppContext.jsx';
import { TEAM } from '../data/seed.js';
import Avatar from '../components/common/Avatar.jsx';

export default function TeamPage() {
  const { tasks } = useApp();
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Team</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {TEAM.map((m) => {
          const mine = tasks.filter((t) => t.assigneeId === m.id);
          return (
            <div key={m.id} className="card flex flex-col items-center p-6 text-center transition hover:shadow-md">
              <Avatar id={m.id} size="h-16 w-16 text-lg" />
              <h3 className="mt-3 font-semibold">{m.name}</h3><p className="text-sm text-slate-500">{m.role}</p>
              <p className="mt-3 text-xs text-slate-500">{mine.filter((t) => t.status !== 'done').length} open · {mine.filter((t) => t.status === 'done').length} completed</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
