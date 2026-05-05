import type { ReactNode } from "react";
import { DashboardShell } from "./components/dashboard-shell";
import { MetricCard } from "./components/metric-card";
import { SectionHeader } from "./components/section-header";
import { TaskAnalyzer } from "./components/task-analyzer";
import { WorkflowCard } from "./components/workflow-card";

const activityRows = [
  {
    title: "Task classified",
    detail: "Lead routing · inbound pricing inquiry",
    time: "2m ago",
    tone: "text-emerald-400/95",
  },
  {
    title: "Workflow touchpoint",
    detail: "Support triage · SLA reminder sent",
    time: "18m ago",
    tone: "text-indigo-300/95",
  },
  {
    title: "Structured output",
    detail: "CRM follow-up payload generated",
    time: "1h ago",
    tone: "text-slate-400",
  },
];

function PlaceholderPanel({
  id,
  title,
  description,
  icon,
}: {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div
      id={id}
      className="scroll-mt-32 rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 shadow-[0_20px_50px_-38px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.05] backdrop-blur-[2px] transition hover:border-white/[0.12]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05] text-slate-400 ring-1 ring-white/[0.05]">
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold tracking-tight text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            UI preview · not connected in demo
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionRule() {
  return (
    <div
      className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      aria-hidden
    />
  );
}

export default function Home() {
  return (
    <DashboardShell
      pageTitle="Overview"
      pageSubtitle="Monitor KPIs, workflows, and live task intelligence"
      activeNav="overview"
    >
      <div className="mx-auto max-w-6xl space-y-14 lg:space-y-16">
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-indigo-950/45 via-[#0b101f] to-[#070a12] p-6 shadow-[0_32px_100px_-48px_rgba(49,46,129,0.55)] ring-1 ring-white/[0.06] sm:p-10">
          <div className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full bg-indigo-500/18 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-indigo-400/95">
                OpsPilot AI
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.45rem] lg:leading-[1.12]">
                AI operations command center
              </h2>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400/95 sm:text-lg">
                Analyze business tasks, classify urgency, and turn operational
                requests into structured next actions.
              </p>
              <p className="mt-6 text-sm text-slate-500">
                <span className="font-medium text-slate-400">Portfolio demo</span>
                {" · "}
                Next.js frontend + FastAPI backend ·{" "}
                <code className="rounded-md border border-white/[0.08] bg-black/35 px-2 py-0.5 font-mono text-xs text-indigo-300/95">
                  POST /analyze-task
                </code>
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-white/[0.1] bg-black/35 px-6 py-5 text-right shadow-inner shadow-black/40 ring-1 ring-white/[0.05]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Live stack
              </p>
              <p className="mt-3 font-mono text-sm font-medium text-white">Next.js</p>
              <p className="mt-1 font-mono text-sm text-indigo-300/95">FastAPI</p>
            </div>
          </div>
        </section>

        <section className="scroll-mt-32 space-y-6">
          <SectionHeader
            eyebrow="Performance"
            title="Key metrics"
            description="Illustrative KPIs — swap for production telemetry when you ship beyond this portfolio slice."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Active workflows"
              value="12"
              detail="3 updated this week"
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              }
            />
            <MetricCard
              label="Tasks analyzed"
              value="48"
              detail="Rolling 24h · ↑12% vs. prior day"
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              }
            />
            <MetricCard
              label="Automation rate"
              value="94%"
              detail="Fewer manual handoffs"
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
            />
            <MetricCard
              label="Avg response time"
              value="2.3m"
              detail="To first structured reply"
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
            />
          </div>
        </section>

        <SectionRule />

        <section id="workflows" className="scroll-mt-32 space-y-6">
          <SectionHeader
            eyebrow="Automation"
            title="Workflow modules"
            description="Named surfaces you can map to CRM, billing, or internal APIs."
          />
          <div className="grid gap-5 md:grid-cols-2">
            <WorkflowCard
              title="Lead routing"
              moduleId="workflow.lead_routing"
              description="Qualify inbound leads from forms, chat, and email; assign owners and next steps."
              status="live"
              accent="indigo"
            />
            <WorkflowCard
              title="Support triage"
              moduleId="workflow.support_triage"
              description="Classify tickets by intent and severity; surface macros and SLA-aware escalation."
              status="live"
              accent="emerald"
            />
            <WorkflowCard
              title="Invoice review"
              moduleId="workflow.invoice_review"
              description="Flag anomalies, align POs, and route finance exceptions before period close."
              status="beta"
              accent="amber"
            />
            <WorkflowCard
              title="CRM follow-up"
              moduleId="workflow.crm_follow_up"
              description="Generate structured follow-ups and tasks from signals and meeting notes."
              status="planned"
              accent="sky"
            />
          </div>
        </section>

        <SectionRule />

        <TaskAnalyzer />

        <SectionRule />

        <section id="activity" className="scroll-mt-32 space-y-6">
          <SectionHeader
            eyebrow="Timeline"
            title="Recent activity"
            description="Sample events — connect to audit logs or webhooks in a production build."
          />
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent shadow-[0_24px_70px_-44px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.05]">
            <div className="border-b border-white/[0.07] bg-white/[0.04] px-6 py-3.5">
              <p className="text-xs font-medium text-slate-400">
                Last synchronized · demo data
              </p>
            </div>
            <ul className="divide-y divide-white/[0.06]">
              {activityRows.map((row) => (
                <li
                  key={row.title + row.time}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition hover:bg-white/[0.02]"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{row.title}</p>
                    <p className="mt-0.5 text-sm text-slate-500">{row.detail}</p>
                  </div>
                  <span className={`text-xs font-semibold ${row.tone}`}>
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SectionRule />

        <section className="scroll-mt-32 space-y-6">
          <SectionHeader
            eyebrow="Workspace"
            title="Integrations & admin"
            description="Familiar SaaS surfaces for a complete shell — no backend wiring in this portfolio build."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <PlaceholderPanel
              id="integrations"
              title="Integrations"
              description="Connect Slack, Salesforce, Zendesk, or custom webhooks when you extend the API."
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              }
            />
            <PlaceholderPanel
              id="team"
              title="Team"
              description="Invite operators, assign roles, and scope workspaces."
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              }
            />
            <PlaceholderPanel
              id="billing"
              title="Billing"
              description="Plans, seats, and usage — stub UI for a complete product shell."
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              }
            />
            <PlaceholderPanel
              id="settings"
              title="Settings"
              description="Workspace preferences, notification defaults, and API keys."
              icon={
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              }
            />
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
