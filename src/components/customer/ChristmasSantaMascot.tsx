export function ChristmasSantaMascot({ visible = true }: { visible?: boolean }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-[62px] right-2 hidden select-none sm:block"
    >
      {/* Festive speech bubble on WhatsApp card hover */}
      <div className="pointer-events-none absolute -top-8 right-1 whitespace-nowrap rounded-xl border border-emerald-400/35 bg-slate-900/95 px-2.5 py-1 text-[10px] font-semibold text-emerald-100 opacity-0 shadow-[0_6px_18px_rgba(16,185,129,0.3)] backdrop-blur-md transition-all duration-300 translate-y-1.5 group-hover:translate-y-0 group-hover:opacity-100">
        Ho Ho Ho! Need help? 🎄
        <span className="absolute -bottom-1 right-6 h-2.5 w-2.5 rotate-45 border-b border-r border-emerald-400/35 bg-slate-900/95" />
      </div>

      {/* Live 3D-Styled Waving Santa perched on the top edge */}
      <div className="animate-santa-live drop-shadow-[0_8px_16px_rgba(220,38,38,0.35)]">
        <svg
          width="66"
          height="78"
          viewBox="0 0 88 104"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <defs>
            <radialGradient id="perchCoat3D" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="42%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </radialGradient>
            <radialGradient id="perchFace3D" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ffedd5" />
              <stop offset="55%" stopColor="#fed7aa" />
              <stop offset="100%" stopColor="#fdba74" />
            </radialGradient>
            <radialGradient id="perchFur3D" cx="38%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>
            <linearGradient id="perchGold3D" x1="36" y1="68" x2="52" y2="78" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="perchBoot3D" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="45%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <radialGradient id="perchGift3D" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="50%" stopColor="#16a34a" />
              <stop offset="100%" stopColor="#14532d" />
            </radialGradient>
          </defs>

          {/* Floating Magic Sparkles */}
          <g className="animate-festive-sparkle">
            <path d="M10 22 L11.5 25.5 L15 27 L11.5 28.5 L10 32 L8.5 28.5 L5 27 L8.5 25.5 Z" fill="#fde047" />
          </g>
          <g className="animate-festive-sparkle" style={{ animationDelay: '0.9s' }}>
            <path d="M77 16 L78.2 18.8 L81 20 L78.2 21.2 L77 24 L75.8 21.2 L73 20 L75.8 18.8 Z" fill="#34d399" />
          </g>

          {/* Left Arm holding a glowing 3D Gift Box */}
          <g>
            <path
              d="M25 60 Q14 66 17 77"
              stroke="url(#perchCoat3D)"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="17" cy="77" r="5" fill="url(#perchFur3D)" />
            <rect x="6" y="72" width="16" height="14" rx="2.5" fill="url(#perchGift3D)" />
            <rect x="13" y="72" width="2.4" height="14" fill="#fde047" />
            <rect x="6" y="78" width="16" height="2.4" fill="#fde047" />
            <circle cx="12.5" cy="71" r="2.2" fill="#facc15" />
            <circle cx="15.8" cy="71" r="2.2" fill="#facc15" />
          </g>

          {/* Right Arm — Actively Waving! */}
          <g className="animate-santa-wave">
            <path
              d="M61 59 Q73 51 74 37"
              stroke="url(#perchCoat3D)"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <ellipse cx="74" cy="39" rx="6.2" ry="4.5" fill="url(#perchFur3D)" />
            <circle cx="75" cy="32" r="5.6" fill="url(#perchCoat3D)" />
            <circle cx="70.5" cy="33.5" r="2.6" fill="url(#perchCoat3D)" />
            <circle cx="73.5" cy="30.2" r="1.4" fill="#fecaca" opacity="0.7" />
          </g>

          {/* Plump 3D Santa Coat Body */}
          <ellipse cx="44" cy="72" rx="23" ry="21" fill="url(#perchCoat3D)" />
          <rect x="40.5" y="53" width="7" height="33" rx="3.5" fill="url(#perchFur3D)" />
          <rect x="21" y="82" width="46" height="8.5" rx="4.2" fill="url(#perchFur3D)" />

          {/* Glossy Black Belt + 3D Gold Buckle */}
          <path d="M22 72 Q44 78 66 72 L66 78 Q44 84 22 78 Z" fill="url(#perchBoot3D)" />
          <rect x="37" y="70.5" width="14" height="10.5" rx="2.4" fill="url(#perchGold3D)" />
          <rect x="40" y="73" width="8" height="5.5" rx="1" fill="#1e293b" />
          <rect x="43.5" y="74.8" width="4.5" height="2" rx="0.8" fill="#fef08a" />

          {/* Dangling 3D Boots resting over the top edge of the WhatsApp card */}
          <rect x="27" y="87" width="13.5" height="11" rx="5" fill="url(#perchBoot3D)" />
          <ellipse cx="32" cy="90" rx="3.2" ry="1.2" fill="#94a3b8" opacity="0.45" />
          <rect x="47.5" y="87" width="13.5" height="11" rx="5" fill="url(#perchBoot3D)" />
          <ellipse cx="52.5" cy="90" rx="3.2" ry="1.2" fill="#94a3b8" opacity="0.45" />

          {/* 3D Round Head */}
          <circle cx="44" cy="38" r="15.5" fill="url(#perchFace3D)" />
          <ellipse cx="35.5" cy="40.5" rx="3.2" ry="2.1" fill="#fb7185" opacity="0.55" />
          <ellipse cx="52.5" cy="40.5" rx="3.2" ry="2.1" fill="#fb7185" opacity="0.55" />

          {/* Blinking Eyes */}
          <g className="animate-santa-blink">
            <circle cx="38.5" cy="36" r="2.2" fill="#0f172a" />
            <circle cx="39.2" cy="35.2" r="0.75" fill="#ffffff" />
            <circle cx="49.5" cy="36" r="2.2" fill="#0f172a" />
            <circle cx="50.2" cy="35.2" r="0.75" fill="#ffffff" />
          </g>

          {/* 3D Nose */}
          <circle cx="44" cy="39.5" r="2.8" fill="#fb7185" />
          <circle cx="43.2" cy="38.6" r="0.9" fill="#ffe4e6" opacity="0.85" />

          {/* Fluffy Beard, Moustache & Smile */}
          <path
            d="M28 40 C27 56 36 65 44 65 C52 65 61 56 60 40 C56 44 50 45 44 45 C38 45 32 44 28 40 Z"
            fill="url(#perchFur3D)"
          />
          <path
            d="M44 42 Q38 40 34 44 Q39 47 44 44.5 Q49 47 54 44 Q50 40 44 42 Z"
            fill="#ffffff"
          />
          <path
            d="M40.5 46.5 Q44 49.5 47.5 46.5"
            stroke="#be123c"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* 3D Velvet Santa Hat & Bouncing Pom-Pom */}
          <path
            d="M27 29 C30 13 46 8 58 17 C62 20 65 24 66 28 C58 24 52 25 27 29 Z"
            fill="url(#perchCoat3D)"
          />
          <rect x="26" y="24.5" width="36" height="8" rx="4" fill="url(#perchFur3D)" />
          <g className="animate-santa-pom">
            <circle cx="67" cy="27" r="5" fill="url(#perchFur3D)" />
            <circle cx="65.5" cy="25.5" r="1.4" fill="#ffffff" />
          </g>
        </svg>
      </div>
    </div>
  );
}
