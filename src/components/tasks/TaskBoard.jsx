import { useState } from 'react';
import { DndContext, DragOverlay, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useApp } from '../../context/AppContext.jsx';
import { STATUSES } from '../../utils/helpers.js';
import TaskColumn from './TaskColumn.jsx';
import TaskCard from './TaskCard.jsx';

export default function TaskBoard({ tasks }) {
  const { moveTask, filters } = useApp();
  const [activeTask, setActiveTask] = useState(null);
  // Small movement threshold lets a simple click still open the task;
  // touch needs a short press so horizontal scrolling still works on phones
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } })
  );
  const columns = STATUSES.filter((s) => filters.status === 'all' || filters.status === s.id);

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;
    const task = tasks.find((t) => t.id === active.id);
    if (task && task.status !== over.id) moveTask(task.id, over.id); // over.id is the column status
  };

  return (
    <DndContext sensors={sensors} onDragStart={({ active }) => setActiveTask(tasks.find((t) => t.id === active.id))} onDragEnd={handleDragEnd} onDragCancel={() => setActiveTask(null)}>
      <div className="flex items-start gap-4 overflow-x-auto pb-4">
        {columns.map((s) => <TaskColumn key={s.id} status={s} tasks={tasks.filter((t) => t.status === s.id)} />)}
      </div>
      <DragOverlay>{activeTask ? <div className="rotate-2 shadow-2xl"><TaskCard task={activeTask} /></div> : null}</DragOverlay>
    </DndContext>
  );
}
