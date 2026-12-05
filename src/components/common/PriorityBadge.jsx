const styles = {
  Low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  Medium: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  High: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
};
export default function PriorityBadge({ priority }) {
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${styles[priority]}`}>{priority}</span>;
}
