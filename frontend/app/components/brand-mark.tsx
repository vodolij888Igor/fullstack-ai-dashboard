import { useId } from "react";

type BrandMarkProps = {
  className?: string;
  size?: number;
};

/**
 * OpsPilot AI — minimal SaaS mark: navigational diamond + focal point (operations “pilot”).
 * Pure SVG, no external assets.
 */
export function BrandMark({ className = "", size = 40 }: BrandMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gid = `opbm-fill-${uid}`;
  const strokeId = `opbm-stroke-${uid}`;

  const view = 40;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${view} ${view}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={gid} x1="8" y1="6" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818cf8" />
          <stop offset="0.45" stopColor="#6366f1" />
          <stop offset="1" stopColor="#5b21b6" />
        </linearGradient>
        <linearGradient id={strokeId} x1="10" y1="10" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a5b4fc" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect
        x={0}
        y={0}
        width={view}
        height={view}
        rx="11"
        fill={`url(#${gid})`}
        className="shadow-[0_0_24px_rgba(99,102,241,0.35)]"
      />
      <rect
        x={0.5}
        y={0.5}
        width={view - 1}
        height={view - 1}
        rx="10.5"
        stroke={`url(#${strokeId})`}
        strokeWidth="1"
      />
      {/* Diamond — orientation / command */}
      <path
        d="M20 11 L27.5 19.25 L20 29 L12.5 19.25 Z"
        stroke="white"
        strokeOpacity="0.92"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Focal node */}
      <circle cx="20" cy="19.5" r="2.25" fill="white" fillOpacity="0.95" />
      {/* Subtle horizon */}
      <path
        d="M11 26.5 H29"
        stroke="white"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
