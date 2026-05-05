"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { ANALYZE_TASK_URL } from "@/lib/api";
import type { AnalyzeTaskResponse } from "@/lib/types";

function priorityBadgeClass(priority: string) {
  const p = priority.toLowerCase();
  if (p === "high")
    return "border-rose-400/45 bg-gradient-to-b from-rose-500/25 to-rose-600/10 text-rose-50 ring-1 ring-rose-400/35 shadow-[0_0_32px_-8px_rgba(244,63,94,0.45)]";
  if (p === "low")
    return "border-slate-500/40 bg-gradient-to-b from-slate-600/35 to-slate-800/25 text-slate-50 ring-1 ring-slate-500/30";
  if (p === "medium")
    return "border-amber-400/45 bg-gradient-to-b from-amber-500/25 to-amber-700/15 text-amber-50 ring-1 ring-amber-400/35 shadow-[0_0_28px_-10px_rgba(245,158,11,0.35)]";
  return "border-indigo-400/40 bg-gradient-to-b from-indigo-500/25 to-indigo-950/30 text-indigo-50 ring-1 ring-indigo-400/28";
}

function FieldShell({
  label,
  hint,
  accent,
  children,
}: {
  label: string;
  hint?: string;
  accent: "indigo" | "rose" | "cyan" | "violet";
  children: ReactNode;
}) {
  const shell = {
    indigo: "border-indigo-400/22 bg-indigo-950/22",
    rose: "border-rose-400/22 bg-rose-950/18",
    cyan: "border-cyan-400/22 bg-cyan-950/18",
    violet: "border-violet-400/24 bg-violet-950/20",
  };
  const labelTone = {
    indigo: "text-indigo-200/95",
    rose: "text-rose-200/95",
    cyan: "text-cyan-200/95",
    violet: "text-violet-200/95",
  };
  return (
    <div
      className={`rounded-2xl border p-5 ring-1 ring-white/[0.04] ${shell[accent]}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p
          className={`text-[10px] font-bold uppercase tracking-[0.18em] ${labelTone[accent]}`}
        >
          {label}
        </p>
        {hint ? (
          <p className="text-[11px] font-medium text-slate-500">{hint}</p>
        ) : null}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function TaskAnalyzer() {
  const [task, setTask] = useState(
    "Customer asked about pricing and wants a demo.",
  );
  const [businessContext, setBusinessContext] = useState(
    "Small SaaS company handling sales and support requests.",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeTaskResponse | null>(null);

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(ANALYZE_TASK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: task.trim(),
          business_context: businessContext.trim(),
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed (${res.status})`);
      }
      const data = (await res.json()) as AnalyzeTaskResponse;
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not reach the API. Is the FastAPI server running on port 8000?",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="analysis"
      className="relative overflow-hidden rounded-2xl border border-indigo-400/22 bg-gradient-to-b from-indigo-950/35 via-[#080d18] to-[#070a12] p-[1px] shadow-[0_28px_80px_-40px_rgba(79,70,229,0.55)] ring-1 ring-white/[0.06]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/55 to-transparent" />
      <div className="rounded-2xl bg-[#070a12]/94 px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-8 border-b border-white/[0.06] pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-indigo-100/95 shadow-inner shadow-black/40 ring-1 ring-white/[0.05]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]"
                aria-hidden
              />
              Featured · Task intelligence
            </div>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Intelligent task analysis
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              Capture unstructured work, send it to your FastAPI layer, and
              receive a routing-ready payload for CRM, ticketing, or automation.
              This build uses placeholder analysis logic — swap the backend when
              you connect models or agents.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-center text-[11px] font-medium text-slate-400 ring-1 ring-white/[0.04]">
                Ingest
              </span>
              <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-center text-[11px] font-medium text-slate-400 ring-1 ring-white/[0.04]">
                Classify
              </span>
              <span className="rounded-lg border border-indigo-400/35 bg-indigo-500/15 px-3 py-2 text-center text-[11px] font-semibold text-indigo-100 ring-1 ring-indigo-400/25">
                Route
              </span>
            </div>
            <p className="max-w-xs text-right text-[11px] leading-relaxed text-slate-500">
              Single POST to your API — pipeline labels are illustrative.
            </p>
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="mt-10 space-y-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold text-indigo-100 ring-1 ring-indigo-400/35">
                  1
                </span>
                <div>
                  <label
                    htmlFor="task"
                    className="text-sm font-semibold tracking-tight text-slate-100"
                  >
                    Request or task
                  </label>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Customer message, ticket body, or internal ops note.
                  </p>
                </div>
              </div>
              <textarea
                id="task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                rows={5}
                className="min-h-[148px] w-full resize-y rounded-xl border border-white/[0.1] bg-[#030711] px-4 py-3.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 shadow-[inset_0_2px_12px_rgba(0,0,0,0.45)] transition focus:border-indigo-400/45 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                placeholder="Paste the raw task…"
                required
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.06] text-xs font-bold text-slate-200 ring-1 ring-white/[0.08]">
                  2
                </span>
                <div className="flex flex-wrap items-baseline gap-2">
                  <label
                    htmlFor="context"
                    className="text-sm font-semibold tracking-tight text-slate-100"
                  >
                    Business context
                  </label>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                    Optional
                  </span>
                  <p className="basis-full text-xs leading-relaxed text-slate-500">
                    Segment, product line, or channel — improves routing fidelity.
                  </p>
                </div>
              </div>
              <textarea
                id="context"
                value={businessContext}
                onChange={(e) => setBusinessContext(e.target.value)}
                rows={5}
                className="min-h-[148px] w-full resize-y rounded-xl border border-white/[0.1] bg-[#030711] px-4 py-3.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 shadow-[inset_0_2px_12px_rgba(0,0,0,0.45)] transition focus:border-indigo-400/45 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                placeholder="Add context your operators would know…"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 min-w-[220px] items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 px-9 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(79,70,229,0.65)] ring-1 ring-white/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-55"
            >
              {loading ? (
                <>
                  <svg
                    className="-ml-1 mr-2 h-4 w-4 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Analyzing…
                </>
              ) : (
                "Run analysis"
              )}
            </button>
            <div className="text-xs text-slate-500">
              <span className="text-slate-600">Endpoint · </span>
              <code className="break-all rounded-xl border border-white/[0.08] bg-black/50 px-3 py-2 font-mono text-[11px] text-indigo-300/95 ring-1 ring-black/60">
                POST {ANALYZE_TASK_URL}
              </code>
            </div>
          </div>
        </form>

        {error ? (
          <div
            className="mt-10 rounded-xl border border-rose-500/35 bg-rose-950/30 px-4 py-3 text-sm text-rose-50 ring-1 ring-rose-400/15"
            role="alert"
          >
            {error}
          </div>
        ) : null}

        {result ? (
          <div className="mt-12 rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.07] via-[#0b101c] to-[#070a12] p-6 shadow-[0_24px_80px_-48px_rgba(99,102,241,0.5)] ring-1 ring-white/[0.05] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Backend response
                </p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                  Structured payload returned by FastAPI — wire fields into CRM,
                  queues, or workflow runners.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/12 px-3 py-1.5 text-[11px] font-semibold text-emerald-100 ring-1 ring-emerald-400/22">
                  200 OK
                </span>
                <span className="rounded-lg border border-white/[0.08] bg-black/40 px-2.5 py-1.5 font-mono text-[10px] text-slate-500 ring-1 ring-black/50">
                  application/json
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <FieldShell
                label="Summary"
                hint="Natural-language synthesis"
                accent="indigo"
              >
                <div className="rounded-xl border border-white/[0.08] bg-[#030711]/90 px-5 py-4 ring-1 ring-black/50">
                  <p className="text-[15px] leading-relaxed text-slate-100">
                    {result.summary}
                  </p>
                </div>
              </FieldShell>

              <div className="grid gap-5 sm:grid-cols-2">
                <FieldShell label="Priority" hint="Urgency tier" accent="rose">
                  <div className="flex min-h-[7.5rem] items-center justify-center rounded-xl border border-white/[0.07] bg-black/35 px-4 py-6 ring-1 ring-black/40">
                    <span
                      className={`inline-flex rounded-full px-6 py-2.5 text-sm font-bold capitalize ${priorityBadgeClass(result.priority)}`}
                    >
                      {result.priority}
                    </span>
                  </div>
                </FieldShell>
                <FieldShell
                  label="Suggested tool"
                  hint="Routing identifier"
                  accent="cyan"
                >
                  <div className="flex min-h-[7.5rem] items-center rounded-xl border border-cyan-400/25 bg-gradient-to-b from-cyan-950/35 to-[#030711]/90 px-4 py-4 ring-1 ring-cyan-400/15">
                    <code className="break-all font-mono text-sm font-semibold text-cyan-100">
                      {result.suggested_tool}
                    </code>
                  </div>
                </FieldShell>
              </div>

              <FieldShell
                label="Recommended action"
                hint="Next step for operators or automation"
                accent="violet"
              >
                <div className="rounded-xl border border-violet-400/25 bg-gradient-to-b from-violet-950/35 to-[#050816]/95 px-5 py-4 ring-1 ring-violet-400/18">
                  <p className="text-sm leading-relaxed text-slate-100">
                    {result.recommended_action}
                  </p>
                </div>
              </FieldShell>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
