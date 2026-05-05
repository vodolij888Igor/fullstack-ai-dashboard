"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { useState } from "react";
import { BrandMark } from "./brand-mark";
import {
  NavIconActivity,
  NavIconAnalysis,
  NavIconBilling,
  NavIconIntegrations,
  NavIconOverview,
  NavIconSettings,
  NavIconTeam,
  NavIconWorkflows,
} from "./nav-icons";

type NavItem = {
  label: string;
  href: string;
  id: string;
  Icon: ComponentType<{ className?: string }>;
};

const navMain: NavItem[] = [
  { label: "Overview", href: "#", id: "overview", Icon: NavIconOverview },
  { label: "Workflows", href: "#workflows", id: "workflows", Icon: NavIconWorkflows },
  { label: "Task Analysis", href: "#analysis", id: "analysis", Icon: NavIconAnalysis },
];

const navWorkspace: NavItem[] = [
  { label: "Activity", href: "#activity", id: "activity", Icon: NavIconActivity },
  {
    label: "Integrations",
    href: "#integrations",
    id: "integrations",
    Icon: NavIconIntegrations,
  },
  { label: "Team", href: "#team", id: "team", Icon: NavIconTeam },
  { label: "Billing", href: "#billing", id: "billing", Icon: NavIconBilling },
  { label: "Settings", href: "#settings", id: "settings", Icon: NavIconSettings },
];

type DashboardShellProps = {
  children: React.ReactNode;
  pageTitle?: string;
  pageSubtitle?: string;
  activeNav?: string;
};

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate: () => void;
}) {
  const Icon = item.Icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`group relative flex items-center gap-3 rounded-xl py-2.5 pl-2.5 pr-3 text-sm font-medium transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-indigo-500/18 via-indigo-500/8 to-transparent text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ring-1 ring-indigo-400/25"
          : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
      }`}
    >
      {active ? (
        <span
          className="absolute left-0 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full bg-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.85)]"
          aria-hidden
        />
      ) : null}
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
          active
            ? "border-indigo-400/30 bg-indigo-500/15 text-indigo-200"
            : "border-white/[0.06] bg-white/[0.03] text-slate-500 group-hover:border-white/[0.1] group-hover:bg-white/[0.05] group-hover:text-slate-300"
        }`}
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
    </Link>
  );
}

export function DashboardShell({
  children,
  pageTitle = "Overview",
  pageSubtitle = "Operational snapshot and intelligence",
  activeNav = "overview",
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const close = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-full flex-1 bg-[#070a12]">
      {sidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-md lg:hidden"
          aria-label="Close menu"
          onClick={close}
        />
      ) : null}

      <aside
        id="sidebar-nav"
        className={`fixed inset-y-0 left-0 z-50 flex w-[17.5rem] flex-col border-r border-white/[0.06] bg-[#05070f]/98 shadow-[8px_0_48px_-12px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition duration-200 ease-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-[4.75rem] shrink-0 items-center gap-3 border-b border-white/[0.06] px-5">
          <BrandMark size={44} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold tracking-tight text-white">
              OpsPilot AI
            </p>
            <p className="text-[11px] font-medium tracking-wide text-slate-500">
              Operations intelligence
            </p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-6">
          <div>
            <p className="mb-2.5 px-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Main
            </p>
            <div className="flex flex-col gap-1">
              {navMain.map((item) => (
                <NavLink
                  key={item.id}
                  item={item}
                  active={activeNav === item.id}
                  onNavigate={close}
                />
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute -left-1 -right-1 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
              aria-hidden
            />
            <div className="rounded-xl border border-white/[0.06] bg-[#060912]/90 p-2 ring-1 ring-black/50">
              <p className="mb-2 px-2.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Workspace
              </p>
              <div className="flex flex-col gap-1">
                {navWorkspace.map((item) => (
                  <NavLink
                    key={item.id}
                    item={item}
                    active={activeNav === item.id}
                    onNavigate={close}
                  />
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="shrink-0 border-t border-white/[0.06] bg-[#05070f]/90 p-4">
          <div className="rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.05] to-transparent px-3 py-3 ring-1 ring-white/[0.03]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Environment
            </p>
            <p className="mt-1.5 font-mono text-[11px] font-medium text-indigo-300/95">
              127.0.0.1:8000
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-500">
              FastAPI · local dev
            </p>
          </div>
        </div>
      </aside>

      <div className="flex min-h-full min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#070a12]/78 backdrop-blur-xl backdrop-saturate-150">
          <div className="flex min-h-[4.75rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.06] lg:hidden"
                onClick={() => setSidebarOpen((o) => !o)}
                aria-expanded={sidebarOpen}
                aria-controls="sidebar-nav"
              >
                <span className="sr-only">Toggle navigation</span>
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
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
              <div className="hidden sm:block">
                <BrandMark size={38} />
              </div>
              <div className="min-w-0">
                <h1 className="page-title-bar truncate">{pageTitle}</h1>
                <p className="page-subtitle-bar hidden truncate sm:block">
                  {pageSubtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/22 bg-amber-500/[0.09] px-2.5 py-1 text-[11px] font-medium text-amber-100/95 ring-1 ring-amber-400/18 sm:px-3 sm:text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/70 opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                Local demo
              </span>
              <div className="hidden h-9 w-px bg-white/[0.08] md:block" aria-hidden />
              <button
                type="button"
                className="hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-200 md:flex"
                title="Notifications (preview)"
              >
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
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </button>
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-gradient-to-br from-indigo-600/90 to-violet-800/90 text-[11px] font-bold tracking-tight text-white shadow-lg shadow-indigo-950/40 ring-2 ring-white/[0.06]"
                title="Account (preview)"
              >
                OP
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-9 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
