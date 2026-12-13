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
      <rect x="1.5" y="1.5" width="29" height="29" rx="3" stroke="#1e293b" strokeWidth="1" />
      {/* Accent bar */}
      <rect x="4" y="4" width="6" height="2.5" fill="#10b981" />
      {/* Geometric O */}
      <rect x="5" y="9" width="9" height="15" rx="1.5" stroke="#f8fafc" strokeWidth="2.4" />
      {/* Geometric B */}
      <path
        d="M17.5 9H23.5C25.1569 9 26.5 10.3431 26.5 12V13.5C26.5 14.8807 25.3807 16 24 16H17.5V9Z"
        stroke="#f8fafc"
        strokeWidth="2.2"
      />
      <path
        d="M17.5 16H24.2C25.7464 16 27 17.2536 27 18.8V21.2C27 22.7464 25.7464 24 24.2 24H17.5V16Z"
        stroke="#10b981"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function BridgeItLogo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bridge IT logo"
    >
      <rect width="48" height="48" rx="6" fill="#0f172a" />
      <rect x="1.5" y="1.5" width="45" height="45" rx="5" stroke="#1e293b" strokeWidth="1.2" />
      {/* Protected Price Floor Baseline */}
      <line x1="8" y1="36" x2="40" y2="36" stroke="#10b981" strokeWidth="2.8" strokeLinecap="square" />
      {/* Farm & Buyer Nodes */}
      <rect x="9" y="27" width="6" height="6" rx="1" fill="#f8fafc" />
      <rect x="33" y="27" width="6" height="6" rx="1" fill="#10b981" />
      {/* Connecting Bridge Span */}
      <path
        d="M12 27C12 16 36 16 36 27"
        stroke="#10b981"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <line x1="24" y1="18.5" x2="24" y2="36" stroke="#f8fafc" strokeWidth="1.8" strokeDasharray="2 2" />
      {/* Apex Node */}
      <rect x="21.5" y="13.5" width="5" height="5" rx="1" fill="#f8fafc" />
    </svg>
  );
}
