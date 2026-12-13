import React from "react";

export function ObLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="4" fill="#0f172a" />
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill="#f8fafc"
        fontSize="14.5"
        fontWeight="800"
        letterSpacing="-0.5"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        OB
      </text>
      <rect x="24" y="5" width="3" height="3" fill="#10b981" />
    </svg>
  );
}

export function BridgeItLogo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bridge IT logo"
    >
      <rect width="40" height="40" rx="5" fill="#0f172a" />
      <path
        d="M9 24C9 15.5 31 15.5 31 24"
        stroke="#f8fafc"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <line x1="8" y1="29" x2="32" y2="29" stroke="#10b981" strokeWidth="2.8" strokeLinecap="square" />
    </svg>
  );
}
