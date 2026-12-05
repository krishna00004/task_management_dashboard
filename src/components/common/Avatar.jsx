import { TEAM } from '../../data/seed.js';

export default function Avatar({ id, name, size = 'h-7 w-7' }) {
  const member = TEAM.find((u) => u.id === id);
  const fullName = name || member?.name || '?';
  const initials = fullName.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <span title={fullName} className={`${size} ${member?.color || 'bg-indigo-600'} inline-flex shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white`}>
      {initials}
    </span>
  );
}
