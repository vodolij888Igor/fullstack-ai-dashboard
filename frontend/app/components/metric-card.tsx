import type { ReactNode } from "react";

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
};

export function MetricCard({ label, value, detail, icon }: MetricCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-5 shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_20px_50px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.04] backdrop-blur-[2px] transition duration-300 hover:border-indigo-400/25 hover:shadow-[0_0_0_1px_rgba(99,102,241,0.12),0_24px_60px_-28px_rgba(49,46,129,0.45)]">
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigo-500/12 blur-3xl transition duration-500 group-hover:bg-indigo-400/16" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            {label}
          </p>
          <p className="mt-2.5 text-2xl font-semibold tabular-nums tracking-tight text-white">
            {value}
          </p>
          <p className="mt-1.5 text-sm leading-snug text-slate-400">{detail}</p>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/[0.12] text-indigo-200 shadow-inner shadow-indigo-950/30 ring-1 ring-white/[0.05]">
          {icon}
        </div>
      </div>
    </div>
  );
}
