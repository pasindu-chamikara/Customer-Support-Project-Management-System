import React from 'react';

/**
 * LuminousWaveRibbon Component
 * Recreates the delicate, multi-stranded iridescent undulating wave ribbon
 * seen in the reference SaaS Hero design.
 */
export function LuminousWaveRibbon({ className = '' }) {
  return (
    <div className={`relative w-full overflow-hidden pointer-events-none select-none ${className}`}>
      <svg
        className="w-full h-36 sm:h-48 md:h-56"
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Main neon gradient running from transparent on the left to vibrant cyan, purple and magenta on the right */}
          <linearGradient id="neonWaveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="15%" stopColor="#e2e8f0" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="70%" stopColor="#c084fc" stopOpacity="0.85" />
            <stop offset="90%" stopColor="#f472b6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0.5" />
          </linearGradient>

          {/* Secondary softer gradient */}
          <linearGradient id="softWaveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="25%" stopColor="#cbd5e1" stopOpacity="0.25" />
            <stop offset="55%" stopColor="#818cf8" stopOpacity="0.55" />
            <stop offset="85%" stopColor="#e879f9" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
          </linearGradient>

          {/* Glowing blur filter */}
          <filter id="ribbonGlow" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient glow fill underneath ribbon */}
        <path
          d="M0,140 C280,100 520,185 820,135 C1120,85 1300,150 1440,110 L1440,220 L0,220 Z"
          fill="url(#neonWaveGrad)"
          fillOpacity="0.04"
        />

        {/* Core multi-layered wave lines creating the iridescent ribbon effect */}
        {/* Strand 1: Bottom edge */}
        <path
          d="M0,152 C260,115 500,195 800,145 C1100,95 1310,165 1440,125"
          stroke="url(#softWaveGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.5"
          fill="none"
        />

        {/* Strand 2 */}
        <path
          d="M0,146 C270,110 510,190 810,140 C1110,90 1320,160 1440,120"
          stroke="url(#neonWaveGrad)"
          strokeWidth="1.5"
          strokeOpacity="0.65"
          fill="none"
        />

        {/* Strand 3: Bright central spine with glow */}
        <path
          d="M0,140 C280,105 520,185 820,135 C1120,85 1330,155 1440,115"
          stroke="url(#neonWaveGrad)"
          strokeWidth="2.5"
          filter="url(#ribbonGlow)"
          fill="none"
        />

        {/* Strand 4 */}
        <path
          d="M0,134 C290,100 530,180 830,130 C1130,80 1340,150 1440,110"
          stroke="url(#neonWaveGrad)"
          strokeWidth="1.6"
          strokeOpacity="0.75"
          fill="none"
        />

        {/* Strand 5 */}
        <path
          d="M0,128 C300,95 540,175 840,125 C1140,75 1350,145 1440,105"
          stroke="url(#softWaveGrad)"
          strokeWidth="1.3"
          strokeOpacity="0.6"
          fill="none"
        />

        {/* Strand 6: Top delicate accent */}
        <path
          d="M0,122 C310,90 550,170 850,120 C1150,70 1360,140 1440,100"
          stroke="url(#neonWaveGrad)"
          strokeWidth="1.0"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Secondary intersecting ribbon creating 3D volume */}
        <path
          d="M0,135 C320,160 580,95 860,150 C1140,205 1320,110 1440,130"
          stroke="url(#softWaveGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.35"
          fill="none"
        />
        <path
          d="M0,142 C330,168 590,102 870,158 C1150,212 1330,118 1440,138"
          stroke="url(#neonWaveGrad)"
          strokeWidth="1.8"
          strokeOpacity="0.4"
          filter="url(#ribbonGlow)"
          fill="none"
        />
      </svg>
    </div>
  );
}

