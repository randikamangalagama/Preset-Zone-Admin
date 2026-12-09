import { Link } from 'wouter';
import { Package, Eye, Download, Tags, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/auth/AuthProvider';
import { ServiceStatus } from '@/components/service-status';

const STATS = [
  { label: 'Preset packs', icon: Package, id: 'packs' },
  { label: 'Categories', icon: Tags, id: 'categories' },
  { label: 'Views (30d)', icon: Eye, id: 'views' },
  { label: 'Downloads (30d)', icon: Download, id: 'downloads' },
];

const ROADMAP = [
  { n: '01', t: 'Layout and services', d: 'Shell, theme, Firebase and Cloudinary config', done: true },
  { n: '02', t: 'Sign-in and protection', d: 'Admin login, guarded routes, logout', done: true },
  { n: '03', t: 'Categories', d: 'Create and organize collection shelves', done: false, href: '/categories' },
  { n: '04', t: 'Add preset pack', d: 'Uploads, metadata, publishing', done: false, href: '/add-preset' },
  { n: '05', t: 'Manage + analytics', d: 'Catalog table, stats on this page', done: false, href: '/presets' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const name = user?.displayName || user?.email?.split('@')[0] || 'creator';
  return (
    <div className="space-y-10">
      <div className="rise">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-400">Dashboard</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-slate-50 md:text-4xl">Welcome back, <span className="text-indigo-300">{name}</span>.</h1>
        <p className="mt-3 max-w-xl text-slate-400">Your workspace is wired and protected. Catalog stats will appear here once presets are connected — nothing below is invented.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map(({ label, icon: Icon, id }, i) => (
          <div key={id} style={{ animationDelay: `${80 + i * 60}ms` }} data-testid={`card-stat-${id}`}
            className="rise rounded-2xl border border-slate-700/60 bg-slate-800 p-5 transition hover:-translate-y-0.5 hover:border-slate-600">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">{label}</span>
              <Icon className="h-4 w-4 text-slate-500" />
            </div>
            <p data-testid={`text-stat-${id}`} className="font-display mt-4 text-3xl font-bold text-slate-600">—</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">Not connected</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <section className="rise rounded-2xl border border-slate-700/60 bg-slate-800 p-6" style={{ animationDelay: '320ms' }}>
          <h2 className="font-display text-lg font-bold text-slate-100">Build roadmap</h2>
          <ol className="mt-5 divide-y divide-slate-700/50">
            {ROADMAP.map((r) => {
              const body = (
                <div className="flex items-center gap-4 py-3.5">
                  <span className={`font-mono text-xs ${r.done ? 'text-amber-400' : 'text-slate-600'}`}>{r.n}</span>
                  <div className="flex-1">
                    <p className={`text-sm ${r.done ? 'text-slate-100' : 'text-slate-300'}`}>{r.t}</p>
                    <p className="text-xs text-slate-500">{r.d}</p>
                  </div>
                  {r.done
                    ? <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">Done</span>
                    : <span className="flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-indigo-300">Planned <ArrowUpRight className="h-3 w-3" /></span>}
                </div>
              );
              return <li key={r.n}>{r.href ? <Link href={r.href} data-testid={`link-roadmap-${r.n}`} className="block rounded-lg transition hover:bg-slate-700/30">{body}</Link> : body}</li>;
            })}
          </ol>
        </section>
        <section className="rise rounded-2xl border border-slate-700/60 bg-slate-800 p-6" style={{ animationDelay: '400ms' }}>
          <h2 className="font-display text-lg font-bold text-slate-100">Services</h2>
          <p className="mb-5 mt-1 text-xs text-slate-500">Live configuration check</p>
          <ServiceStatus compact />
        </section>
      </div>
    </div>
  );
}
