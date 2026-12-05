import { useDraggable, useDroppable } from '@dnd-kit/core';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import TaskCard from './TaskCard.jsx';

// Makes one TaskCard draggable
function DraggableCard({ task }) {
  const { setModal } = useApp();
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: task.id });
  return (
    <div ref={setNodeRef} {...attributes} {...listeners}>
      <TaskCard task={task} dragging={isDragging} onClick={() => setModal({ mode: 'view', task })} />
    </div>
  );
}

// One Kanban column; also a drop target whose id is the status id
export default function TaskColumn({ status, tasks }) {
  const { setModal } = useApp();
  const { setNodeRef, isOver } = useDroppable({ id: status.id });
  return (
    <section className={`flex w-72 shrink-0 flex-col rounded-2xl p-3 transition sm:w-80 lg:w-auto lg:min-w-0 lg:flex-1 ${isOver ? 'bg-indigo-50 ring-2 ring-indigo-300 dark:bg-indigo-500/10' : 'bg-slate-100/70 dark:bg-slate-900/60'}`}>
      <header className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${status.dot}`} />
          <h3 className="text-sm font-semibold">{status.label}</h3>
          <span className="rounded-full bg-white px-2 text-xs text-slate-500 dark:bg-slate-800">{tasks.length}</span>
        </div>
        <button className="icon-btn p-1" onClick={() => setModal({ mode: 'create', status: status.id })} aria-label={`Add task to ${status.label}`}><Plus size={16} /></button>
      </header>
      <div ref={setNodeRef} className="flex min-h-[120px] flex-1 flex-col gap-3">
        {tasks.map((t) => <DraggableCard key={t.id} task={t} />)}
        {tasks.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-400 dark:border-slate-700">No tasks here</p>}
      </div>
    </section>
  );
}
