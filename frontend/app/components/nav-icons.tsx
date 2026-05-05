/** Minimal 18×18 stroke icons for sidebar navigation — no external icon library. */

const w = 1.65;

export function NavIconOverview({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" strokeWidth={w} />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" strokeWidth={w} />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" strokeWidth={w} />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" strokeWidth={w} />
    </svg>
  );
}

export function NavIconWorkflows({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <rect x="3" y="4" width="18" height="6" rx="2" strokeWidth={w} />
      <rect x="3" y="14" width="11" height="6" rx="2" strokeWidth={w} />
      <path d="M18 17h3" strokeWidth={w} strokeLinecap="round" />
    </svg>
  );
}

export function NavIconAnalysis({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <rect x="8" y="2" width="8" height="20" rx="2" strokeWidth={w} />
      <path d="M11 7h5M11 11h5M11 15h4" strokeWidth={w} strokeLinecap="round" />
    </svg>
  );
}

export function NavIconActivity({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <path d="M4 18V6M10 18V10M16 18v-8M22 18V4" strokeWidth={w} strokeLinecap="round" />
    </svg>
  );
}

export function NavIconIntegrations({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <path d="M8 12h8M12 8v8" strokeWidth={w} strokeLinecap="round" />
      <circle cx="8" cy="12" r="3" strokeWidth={w} />
      <circle cx="16" cy="12" r="3" strokeWidth={w} />
    </svg>
  );
}

export function NavIconTeam({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <circle cx="9" cy="7" r="3" strokeWidth={w} />
      <path
        d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"
        strokeWidth={w}
        strokeLinecap="round"
      />
      <circle cx="17" cy="8" r="2.5" strokeWidth={w} />
      <path d="M21 21v-1a3 3 0 00-3-3h-1" strokeWidth={w} strokeLinecap="round" />
    </svg>
  );
}

export function NavIconBilling({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth={w} />
      <path d="M3 10h18" strokeWidth={w} />
      <path d="M7 15h4" strokeWidth={w} strokeLinecap="round" />
    </svg>
  );
}

export function NavIconSettings({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      <circle cx="12" cy="12" r="3" strokeWidth={w} />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        strokeWidth={w}
        strokeLinecap="round"
      />
    </svg>
  );
}
