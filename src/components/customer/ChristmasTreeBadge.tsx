export function ChristmasTreeBadge({ visible = true }: { visible?: boolean }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-3 left-3 z-40 hidden select-none sm:block"
    >
      <div className="relative flex flex-col items-center drop-shadow-[0_10px_22px_rgba(14,165,233,0.3)]">
        <svg
          width="88"
          height="112"
          viewBox="0 0 92 118"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <defs>
            {/* 3D Volumetric Tree Gradients */}
            <radialGradient id="treeTop3D" cx="36%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="45%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#065f46" />
            </radialGradient>
            <radialGradient id="treeMid3D" cx="35%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="48%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </radialGradient>
            <radialGradient id="treeBot3D" cx="34%" cy="34%" r="78%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#047857" />
              <stop offset="100%" stopColor="#022c22" />
            </radialGradient>
            <linearGradient id="trunk3D" x1="39" y1="92" x2="53" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="45%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <radialGradient id="starGlow3D" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef9c3" stopOpacity="1" />
              <stop offset="45%" stopColor="#facc15" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="snowGround3D" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#bae6fd" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
            </radialGradient>
            {/* Glossy 3D Bauble Gradients */}
            <radialGradient id="orbRed" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="45%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </radialGradient>
            <radialGradient id="orbGold" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="45%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#a16207" />
            </radialGradient>
            <radialGradient id="orbBlue" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="45%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#075985" />
            </radialGradient>
            <radialGradient id="orbPink" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="45%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#9d174d" />
            </radialGradient>
          </defs>

          {/* Ambient Snow Mound */}
          <ellipse cx="46" cy="109" rx="39" ry="7" fill="url(#snowGround3D)" />
          <ellipse cx="46" cy="107" rx="18" ry="3" fill="#0f172a" opacity="0.28" />

          {/* 3D Trunk */}
          <rect x="40" y="93" width="12" height="15" rx="2.5" fill="url(#trunk3D)" />

          {/* Bottom 3D Foliage Tier */}
          <path d="M46 53 L81 95 Q46 102 11 95 Z" fill="url(#treeBot3D)" />
          <path d="M16 94 Q46 100 76 94" stroke="#e0f2fe" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />

          {/* Middle 3D Foliage Tier */}
          <path d="M46 34 L73 72 Q46 78 19 72 Z" fill="url(#treeMid3D)" />
          <path d="M23 71 Q46 76 69 71" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />

          {/* Top 3D Foliage Tier */}
          <path d="M46 17 L64 49 Q46 54 28 49 Z" fill="url(#treeTop3D)" />

          {/* Glowing Garland Ribbons */}
          <path
            d="M32 45 Q46 52 60 45"
            stroke="#fde047"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="2.5 3.5"
            opacity="0.9"
          />
          <path
            d="M24 67 Q46 76 68 67"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="2.5 3.5"
            opacity="0.9"
          />
          <path
            d="M17 88 Q46 98 75 88"
            stroke="#f472b6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="2.5 3.5"
            opacity="0.9"
          />

          {/* 3D Glossy Twinkling Ornaments with Specular Highlights */}
          <g className="animate-pulse">
            <circle cx="46" cy="35" r="3.6" fill="url(#orbRed)" />
            <circle cx="44.8" cy="33.8" r="1" fill="#ffffff" opacity="0.85" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '0.4s' }}>
            <circle cx="36" cy="44" r="3.1" fill="url(#orbGold)" />
            <circle cx="35" cy="43" r="0.9" fill="#ffffff" opacity="0.85" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '0.8s' }}>
            <circle cx="56" cy="44" r="3.1" fill="url(#orbBlue)" />
            <circle cx="55" cy="43" r="0.9" fill="#ffffff" opacity="0.85" />
          </g>

          <g className="animate-pulse" style={{ animationDelay: '0.2s' }}>
            <circle cx="31" cy="61" r="3.6" fill="url(#orbPink)" />
            <circle cx="29.8" cy="59.8" r="1" fill="#ffffff" opacity="0.85" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '0.6s' }}>
            <circle cx="46" cy="58" r="3.8" fill="url(#orbBlue)" />
            <circle cx="44.8" cy="56.8" r="1.1" fill="#ffffff" opacity="0.9" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '1.0s' }}>
            <circle cx="61" cy="62" r="3.5" fill="url(#orbGold)" />
            <circle cx="59.8" cy="60.8" r="1" fill="#ffffff" opacity="0.85" />
          </g>

          <g className="animate-pulse" style={{ animationDelay: '0.3s' }}>
            <circle cx="25" cy="83" r="3.8" fill="url(#orbGold)" />
            <circle cx="23.8" cy="81.8" r="1.1" fill="#ffffff" opacity="0.85" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '0.7s' }}>
            <circle cx="40" cy="79" r="3.9" fill="url(#orbRed)" />
            <circle cx="38.8" cy="77.8" r="1.1" fill="#ffffff" opacity="0.9" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '1.1s' }}>
            <circle cx="55" cy="82" r="3.7" fill="url(#orbPink)" />
            <circle cx="53.8" cy="80.8" r="1" fill="#ffffff" opacity="0.85" />
          </g>
          <g className="animate-pulse" style={{ animationDelay: '0.5s' }}>
            <circle cx="67" cy="86" r="3.5" fill="url(#orbBlue)" />
            <circle cx="65.8" cy="84.8" r="1" fill="#ffffff" opacity="0.85" />
          </g>

          {/* 3D Glowing Star Topper */}
          <circle cx="46" cy="14" r="13" fill="url(#starGlow3D)" className="animate-pulse" />
          <path
            d="M46 4 L48.8 10.4 L55.6 11 L50.4 15.6 L52 22.2 L46 18.6 L40 22.2 L41.6 15.6 L36.4 11 L43.2 10.4 Z"
            fill="url(#orbGold)"
            stroke="#fef9c3"
            strokeWidth="0.9"
          />

          {/* 3D Gift Boxes under tree */}
          <g>
            <rect x="17" y="96" width="16" height="12" rx="2.2" fill="#e11d48" />
            <rect x="17" y="96" width="16" height="4" rx="1.5" fill="#fb7185" opacity="0.4" />
            <rect x="24" y="96" width="2.4" height="12" fill="#fde047" />
            <rect x="17" y="101" width="16" height="2.2" fill="#fde047" />
          </g>
          <g>
            <rect x="57" y="98" width="15" height="10" rx="2" fill="#0284c7" />
            <rect x="57" y="98" width="15" height="3.5" rx="1.2" fill="#7dd3fc" opacity="0.4" />
            <rect x="63.5" y="98" width="2.2" height="10" fill="#f472b6" />
            <rect x="57" y="102" width="15" height="2" fill="#f472b6" />
          </g>
        </svg>
      </div>
    </div>
  );
}
