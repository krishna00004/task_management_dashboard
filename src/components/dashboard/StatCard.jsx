export default function StatCard({ label, value, icon: Icon, tone }) {
  return (
    <div className="card flex items-center gap-4 p-5 transition hover:shadow-md">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon size={22} /></span>
      <div><p className="text-2xl font-bold">{value}</p><p className="text-sm text-slate-500 dark:text-slate-400">{label}</p></div>
    </div>
  );
}
