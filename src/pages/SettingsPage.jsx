import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';

export default function SettingsPage() {
  const { user, setUser, dark, setDark, resetData } = useApp();
  const [name, setName] = useState(user.name);
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const save = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setUser({ ...user, name: name.trim() }); // persisted to localStorage by the context
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <form onSubmit={save} className="card space-y-4 p-5">
        <h2 className="font-semibold">Profile</h2>
        <div><label className="mb-1 block text-sm font-medium">Display name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><label className="mb-1 block text-sm font-medium">Email</label><input className="input opacity-60" value={user.email} disabled /></div>
        <button className="btn-primary" type="submit">{saved ? 'Saved ✓' : 'Save profile'}</button>
      </form>
      <div className="card flex items-center justify-between gap-4 p-5">
        <div><h2 className="font-semibold">Dark mode</h2><p className="text-sm text-slate-500">Easier on the eyes at night.</p></div>
        <button onClick={() => setDark(!dark)} role="switch" aria-checked={dark} className={`relative h-6 w-11 shrink-0 rounded-full transition ${dark ? 'bg-indigo-600' : 'bg-slate-300'}`}>
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${dark ? 'left-[22px]' : 'left-0.5'}`} /></button>
      </div>
      <div className="card flex flex-wrap items-center justify-between gap-3 p-5">
        <div><h2 className="font-semibold">Reset demo data</h2><p className="text-sm text-slate-500">Restore the original sample tasks.</p></div>
        {confirm ? <div className="flex gap-2"><button className="btn bg-rose-600 text-white" onClick={() => { resetData(); setConfirm(false); }}>Yes, reset</button><button className="btn-ghost" onClick={() => setConfirm(false)}>Cancel</button></div>
          : <button className="btn-ghost" onClick={() => setConfirm(true)}>Reset</button>}
      </div>
    </div>
  );
}
