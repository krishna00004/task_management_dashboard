import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { toISO, today } from '../utils/helpers.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarPage() {
  const { tasks, setModal } = useApp();
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  // Leading empty cells so day 1 lands on the right weekday, then one cell per day
  const cells = [...Array(month.getDay()).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => toISO(new Date(month.getFullYear(), month.getMonth(), i + 1)))];
  const shift = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h1>
        <div className="flex gap-1"><button className="icon-btn" onClick={() => shift(-1)} aria-label="Previous month"><ChevronLeft size={18} /></button>
          <button className="icon-btn" onClick={() => shift(1)} aria-label="Next month"><ChevronRight size={18} /></button></div>
      </div>
      <div className="card overflow-x-auto p-2 sm:p-4">
        <div className="grid min-w-[560px] grid-cols-7 gap-1">
          {DAYS.map((d) => <div key={d} className="p-1 text-center text-xs font-medium text-slate-400">{d}</div>)}
          {cells.map((iso, i) => {
            if (!iso) return <div key={i} />;
            const list = tasks.filter((t) => t.dueDate === iso);
            return (
              <div key={iso} className={`min-h-[84px] rounded-lg border p-1.5 ${iso === today() ? 'border-indigo-400 bg-indigo-50/60 dark:bg-indigo-500/10' : 'border-slate-100 dark:border-slate-800'}`}>
                <p className="text-xs font-medium text-slate-500">{Number(iso.slice(8))}</p>
                {list.slice(0, 2).map((t) => (
                  <button key={t.id} onClick={() => setModal({ mode: 'view', task: t })} className="mt-1 block w-full truncate rounded bg-indigo-100 px-1 py-0.5 text-left text-[11px] text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-200">{t.title}</button>
                ))}
                {list.length > 2 && <p className="mt-0.5 text-[11px] text-slate-400">+{list.length - 2} more</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
