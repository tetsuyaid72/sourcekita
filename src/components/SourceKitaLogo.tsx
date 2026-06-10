import React from 'react';

interface SourceKitaLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
  iconOnly?: boolean;
}

export const SourceKitaLogo: React.FC<SourceKitaLogoProps> = ({
  size = 32,
  showText = false,
  className = '',
  iconOnly = false
}) => {
  // SVG ViewBox is 120x120 for precision drawing.
  // We scale the size of the container proportionally.
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`} id="sourcekita-logo-component">
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          {/* Main Orange Premium Gradient for Cube Top Face */}
          <linearGradient id="logo-top-grad" x1="38" y1="52" x2="82" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" /> {/* soft orange */}
            <stop offset="100%" stopColor="#F97316" /> {/* primary orange */}
          </linearGradient>

          {/* Glowing Star Sparkle Gradient */}
          <linearGradient id="logo-spark-grad" x1="74" y1="30" x2="102" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" /> {/* amber yellow */}
            <stop offset="100%" stopColor="#F59E0B" /> {/* deep amber */}
          </linearGradient>

          {/* Shadow effect under the cube for realism */}
          <filter id="cube-shadow" x="20" y="80" width="80" height="40" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="3" />
            <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.15 0" />
          </filter>
        </defs>

        {/* Subtle ground shadow under the package */}
        <ellipse cx="60" cy="104" rx="22" ry="6" fill="#1C1917" className="opacity-20 dark:opacity-40" />

        {/* ==========================================
            ISOMETRIC DEVELOPER BOX/PACKAGE
            ========================================== */}
        {/* Cube Left Face */}
        <path
          d="M 38,52 L 60,64 L 60,102 L 38,90 Z"
          fill="#EA580C" /* deep primary dark orange */
          className="dark:fill-[#E04E00]"
          stroke="#1C1917"
          strokeWidth="3.5"
          strokeLinejoin="bevel"
        />

        {/* Cube Right Face */}
        <path
          d="M 60,64 L 82,52 L 82,90 L 60,102 Z"
          fill="#F59E0B" /* accent amber for warm contrast */
          className="dark:fill-[#D97706]"
          stroke="#1C1917"
          strokeWidth="3.5"
          strokeLinejoin="bevel"
        />

        {/* Cube Top Face */}
        <path
          d="M 60,40 L 82,52 L 60,64 L 38,52 Z"
          fill="url(#logo-top-grad)"
          stroke="#1C1917"
          strokeWidth="3.5"
          strokeLinejoin="bevel"
        />

        {/* Left Side Highlight line inside the Box to give a tech look */}
        <path
          d="M 42,56 L 58,65"
          stroke="#FFF7ED"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="opacity-40"
        />

        {/* ==========================================
            CODE BRACKETS < > WRAPPING THE BOX
            ========================================== */}
        {/* Left Code Bracket < */}
        <path
          d="M 28,48 L 14,60 L 28,72"
          stroke="#1C1917"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="dark:stroke-white transition-all duration-200"
        />
        {/* Dark Mode accent layer to give a nice high-contrast background to bracket highlights */}
        <path
          d="M 28,48 L 14,60 L 28,72"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-0 dark:opacity-10"
        />

        {/* Right Code Bracket > */}
        <path
          d="M 92,48 L 106,60 L 92,72"
          stroke="#1C1917"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="dark:stroke-white transition-all duration-200"
        />

        {/* ==========================================
            GLOWING PREMIUM SPARK & PLUS
            ========================================== */}
        {/* 4-point sparkle (Star of success) */}
        <path
          d="M 88,14 Q 88,28 102,28 Q 88,28 88,42 Q 88,28 74,28 Q 88,28 88,14 Z"
          fill="url(#logo-spark-grad)"
          stroke="#1C1917"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* A tiny mini-spark/plus adjacent to symbolize continuous growth */}
        <path
          d="M 103,15 M 99,15 L 107,15 M 103,11 L 103,19"
          stroke="#1C1917"
          strokeWidth="2"
          strokeLinecap="round"
          className="dark:stroke-amber-400"
        />
      </svg>

      {/* Brand Text Render */}
      {showText && !iconOnly && (
        <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-[#F97316] to-[#F59E0B] dark:from-[#FB923C] dark:to-[#FBBF24] bg-clip-text text-transparent ml-0.5">
          SourceKita
        </span>
      )}
    </div>
  );
};
