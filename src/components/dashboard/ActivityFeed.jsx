import { timeAgo } from '../../utils/helpers.js';
import Avatar from '../common/Avatar.jsx';

export default function ActivityFeed({ items }) {
  if (items.length === 0) return <p className="text-sm text-slate-500">No activity yet. Create or move a task to see updates here.</p>;
  return (
    <ul className="space-y-4">
      {items.slice(0, 6).map((a) => (
        <li key={a.id} className="flex items-start gap-3">
          <Avatar name={a.user} />
          <p className="min-w-0 text-sm"><span className="font-medium">{a.user}</span> {a.text}<span className="block text-xs text-slate-400">{timeAgo(a.time)}</span></p>
        </li>
      ))}
    </ul>
  );
}
