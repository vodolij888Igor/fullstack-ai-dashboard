type WorkflowCardProps = {
  title: string;
  moduleId: string;
  description: string;
  status: "live" | "beta" | "planned";
  accent: "indigo" | "emerald" | "amber" | "sky";
};

const accentStyles = {
  indigo:
    "border-indigo-400/20 from-indigo-500/[0.14] via-[#0a0f18] to-[#070a12] ring-indigo-400/15 shadow-[0_0_40px_-16px_rgba(99,102,241,0.35)]",
  emerald:
    "border-emerald-400/20 from-emerald-500/[0.12] via-[#0a0f18] to-[#070a12] ring-emerald-400/15 shadow-[0_0_40px_-16px_rgba(16,185,129,0.28)]",
  amber:
    "border-amber-400/20 from-amber-500/[0.12] via-[#0a0f18] to-[#070a12] ring-amber-400/15 shadow-[0_0_40px_-16px_rgba(245,158,11,0.22)]",
  sky: "border-sky-400/20 from-sky-500/[0.12] via-[#0a0f18] to-[#070a12] ring-sky-400/15 shadow-[0_0_40px_-16px_rgba(14,165,233,0.22)]",
} as const;

const barStyles = {
  indigo: "from-indigo-400 to-indigo-600",
  emerald: "from-emerald-400 to-emerald-600",
  amber: "from-amber-400 to-amber-600",
  sky: "from-sky-400 to-sky-600",
} as const;

const statusLabel = {
  live: "Live",
  beta: "Beta",
  planned: "Planned",
} as const;

export function WorkflowCard({
  title,
  moduleId,
  description,
  status,
  accent,
}: WorkflowCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 ring-1 backdrop-blur-sm transition duration-300 hover:border-white/15 ${accentStyles[accent]}`}
    >
      <div
        className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${barStyles[accent]}`}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent opacity-80" />
      <div className="relative pl-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Workflow module
            </p>
            <h3 className="mt-2 text-base font-semibold tracking-tight text-white">
              {title}
            </h3>
            <p className="mt-1 font-mono text-[11px] text-slate-500">{moduleId}</p>
          </div>
          <span className="shrink-0 rounded-full border border-white/[0.1] bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-200 ring-1 ring-white/[0.05]">
            {statusLabel[status]}
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">{description}</p>
      </div>
    </div>
  );
}
