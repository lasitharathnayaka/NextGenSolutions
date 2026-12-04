export function ChristmasTreeBadge({ visible = true }: { visible?: boolean }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-3 left-3 z-40 hidden select-none sm:block"
    >
      <div className="relative flex flex-col items-center drop-shadow-[0_6px_18px_rgba(14,165,233,0.28)]">
        <svg
          width="88"
          height="112"
          viewBox="0 0 88 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="treeTop" x1="44" y1="16" x2="44" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="treeMid" x1="44" y1="36" x2="44" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="treeBot" x1="44" y1="56" x2="44" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
            <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#facc15" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="snowGround" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft snowy ground */}
          <ellipse cx="44" cy="104" rx="34" ry="6" fill="url(#snowGround)" />

          {/* Tree trunk */}
          <rect x="38" y="90" width="12" height="14" rx="2" fill="#78350f" />
          <rect x="40" y="90" width="4" height="14" rx="1" fill="#92400e" />

          {/* Bottom foliage tier */}
          <path
            d="M44 52 L77 92 Q44 97 11 92 Z"
            fill="url(#treeBot)"
          />
          {/* Middle foliage tier */}
          <path
            d="M44 33 L70 69 Q44 74 18 69 Z"
            fill="url(#treeMid)"
          />
          {/* Top foliage tier */}
          <path
            d="M44 16 L62 47 Q44 51 26 47 Z"
            fill="url(#treeTop)"
          />

          {/* Golden tinsel garlands */}
          <path
            d="M31 44 Q44 50 57 44"
            stroke="#fde047"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 3"
            opacity="0.85"
          />
          <path
            d="M23 65 Q44 73 65 65"
            stroke="#38bdf8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 3"
            opacity="0.85"
          />
          <path
            d="M17 86 Q44 95 71 86"
            stroke="#f472b6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 3"
            opacity="0.85"
          />

          {/* Colourful twinkling ornaments */}
          <circle cx="44" cy="34" r="3" fill="#ef4444" className="animate-pulse" />
          <circle cx="35" cy="43" r="2.6" fill="#facc15" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          <circle cx="53" cy="43" r="2.6" fill="#38bdf8" className="animate-pulse" style={{ animationDelay: '0.8s' }} />

          <circle cx="30" cy="59" r="3.1" fill="#f472b6" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
          <circle cx="44" cy="56" r="3.2" fill="#38bdf8" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          <circle cx="58" cy="60" r="3" fill="#facc15" className="animate-pulse" style={{ animationDelay: '1.0s' }} />

          <circle cx="24" cy="80" r="3.3" fill="#facc15" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
          <circle cx="38" cy="76" r="3.3" fill="#ef4444" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
          <circle cx="52" cy="79" r="3.2" fill="#a855f7" className="animate-pulse" style={{ animationDelay: '1.1s' }} />
          <circle cx="64" cy="83" r="3.1" fill="#38bdf8" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <circle cx="31" cy="88" r="2.8" fill="#34d399" className="animate-pulse" style={{ animationDelay: '0.9s' }} />
          <circle cx="47" cy="89" r="2.8" fill="#f43f5e" className="animate-pulse" style={{ animationDelay: '0.1s' }} />

          {/* Glowing star topper */}
          <circle cx="44" cy="13" r="11" fill="url(#starGlow)" className="animate-pulse" />
          <path
            d="M44 4 L46.6 10 L53 10.6 L48.1 14.8 L49.6 21 L44 17.6 L38.4 21 L39.9 14.8 L35 10.6 L41.4 10 Z"
            fill="#facc15"
            stroke="#fef08a"
            strokeWidth="0.8"
          />

          {/* Wrapped colourful gift boxes under the tree */}
          {/* Gift 1: Red + Gold */}
          <rect x="18" y="93" width="15" height="11" rx="2" fill="#e11d48" />
          <rect x="24.5" y="93" width="2.2" height="11" fill="#fde047" />
          <rect x="18" y="97.5" width="15" height="2" fill="#fde047" />

          {/* Gift 2: Sky Blue + Pink Ribbon */}
          <rect x="55" y="95" width="14" height="9" rx="2" fill="#0284c7" />
          <rect x="61" y="95" width="2" height="9" fill="#f472b6" />
          <rect x="55" y="98.5" width="14" height="1.8" fill="#f472b6" />
        </svg>
      </div>
    </div>
  );
}
