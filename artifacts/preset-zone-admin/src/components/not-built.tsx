import { Construction, Check, type LucideIcon } from 'lucide-react';

export function NotBuilt({ icon: Icon, step, title, intro, scope, depends }: {
  icon: LucideIcon; step: string; title: string; intro: string; scope: string[]; depends: string;
}) {
  return (
    <div className="rise space-y-8">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-indigo-300">{step}</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-slate-50 md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-slate-400">{intro}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-slate-700/60 bg-slate-800 p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400/10 ring-1 ring-amber-400/30"><Icon className="h-5 w-5 text-amber-400" /></div>
            <div>
              <p className="font-medium text-slate-100">Planned scope</p>
              <p className="text-xs text-slate-500">What this screen will do once built</p>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {scope.map((s) => (
              <li key={s} className="flex gap-3 text-sm text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />{s}</li>
            ))}
          </ul>
        </section>
        <section data-testid="status-not-built" className="flex flex-col rounded-2xl border border-dashed border-amber-400/30 bg-amber-400/[0.03] p-6">
          <Construction className="h-6 w-6 text-amber-400" />
          <p className="font-display mt-4 text-xl font-bold text-slate-100">Not built yet</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">This page is intentionally empty. No form or data is shown here so nothing can be saved by mistake.</p>
          <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-widest text-slate-500">Depends on: <span className="text-slate-300">{depends}</span></p>
        </section>
      </div>
    </div>
  );
}
