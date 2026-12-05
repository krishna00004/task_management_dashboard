import { useMemo } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { applyFilters } from '../utils/helpers.js';

// Returns the tasks after search + filters + sorting are applied
export default function useFilteredTasks() {
  const { tasks, filters } = useApp();
  return useMemo(() => applyFilters(tasks, filters), [tasks, filters]);
}
