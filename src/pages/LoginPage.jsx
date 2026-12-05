import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { DEMO_USER } from '../data/seed.js';

export default function LoginPage() {
  const { user, login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  if (user) return <Navigate to="/" replace />; // already signed in

  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) return setError('Please enter your email and password.');
    if (!login(email, password)) setError('Invalid credentials. Use the demo account below.');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="card w-full max-w-md p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 text-white"><Layers size={22} /></span>
          <div><h1 className="text-xl font-bold">TaskFlow</h1><p className="text-sm text-slate-500">Sign in to your workspace</p></div>
        </div>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div><label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
          <div><label className="mb-1 block text-sm font-medium">Password</label>
            <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" /></div>
          {error && <p className="rounded-lg bg-rose-50 p-2 text-sm text-rose-600 dark:bg-rose-500/10">{error}</p>}
          <button className="btn-primary w-full" type="submit">Log in</button>
        </form>
        <div className="mt-5 rounded-xl bg-indigo-50 p-4 text-sm dark:bg-indigo-500/10">
          <p className="font-semibold text-indigo-700 dark:text-indigo-300">Demo credentials</p>
          <p className="mt-1 break-all">Email: {DEMO_USER.email}<br />Password: {DEMO_USER.password}</p>
          <button className="mt-2 text-xs font-medium text-indigo-600 underline" onClick={() => { setEmail(DEMO_USER.email); setPassword(DEMO_USER.password); setError(''); }}>Fill demo credentials</button>
        </div>
      </div>
    </div>
  );
}
