export function ChristmasSantaSleigh({ visible = true }: { visible?: boolean }) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-20 z-[55] overflow-hidden h-24 select-none"
    >
      <div className="animate-santa-fly inline-block">
        <div className="animate-santa-bob flex items-center gap-1 drop-shadow-[0_4px_14px_rgba(250,204,21,0.35)]">
          {/* Sparkling golden stardust trail */}
          <svg
            width="196"
            height="64"
            viewBox="0 0 196 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Magic stardust behind sleigh */}
            <circle cx="8" cy="40" r="1.6" fill="#fde047" opacity="0.5" className="animate-pulse" />
            <circle cx="18" cy="34" r="2.1" fill="#fef08a" opacity="0.7" className="animate-pulse" />
            <circle cx="28" cy="43" r="1.8" fill="#38bdf8" opacity="0.65" className="animate-pulse" />
            <circle cx="38" cy="37" r="2.2" fill="#fde047" opacity="0.85" className="animate-pulse" />
            <path
              d="M6 42 Q26 36 46 42"
              stroke="#fde047"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              strokeLinecap="round"
              opacity="0.6"
            />

            {/* Gift sack in sleigh */}
            <circle cx="62" cy="31" r="9" fill="#16a34a" />
            <path d="M56 26 L68 26" stroke="#fde047" strokeWidth="1.5" />
            <rect x="54" y="23" width="6" height="6" rx="1" fill="#38bdf8" transform="rotate(-12 54 23)" />

            {/* Santa Claus */}
            {/* Red coat body */}
            <ellipse cx="77" cy="34" rx="8.5" ry="9" fill="#dc2626" />
            {/* White coat trim & belt */}
            <rect x="69" y="34" width="16" height="2.4" rx="1" fill="#1e293b" />
            <rect x="75.5" y="33.6" width="3.5" height="3.2" rx="0.6" fill="#facc15" />
            {/* Face */}
            <circle cx="78" cy="21" r="5" fill="#fed7aa" />
            {/* Fluffy white beard */}
            <path
              d="M73 22 Q78 30 83 22 Q81 26 78 27 Q75 26 73 22 Z"
              fill="#ffffff"
            />
            {/* Rosy cheek & eye */}
            <circle cx="80.5" cy="20.2" r="0.8" fill="#1e293b" />
            <circle cx="81.3" cy="21.8" r="1.1" fill="#fb7185" opacity="0.7" />
            {/* Santa hat */}
            <path d="M72 19 Q77 9 84 17 Z" fill="#dc2626" />
            <rect x="72" y="17.5" width="11.5" height="2.6" rx="1.3" fill="#ffffff" />
            <circle cx="71.5" cy="14" r="2.2" fill="#ffffff" />
            {/* Waving arm */}
            <path
              d="M82 29 L89 24"
              stroke="#dc2626"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="90" cy="23.5" r="2" fill="#ffffff" />

            {/* Red & Gold Sleigh */}
            <path
              d="M48 33 Q52 46 66 46 L88 46 Q96 46 98 37 L92 37 Q90 41 85 41 L57 41 Q53 41 51 33 Z"
              fill="#dc2626"
              stroke="#facc15"
              strokeWidth="1.4"
            />
            {/* Golden runner */}
            <path
              d="M46 51 L96 51 Q103 51 105 44"
              stroke="#facc15"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="60" y1="46" x2="58" y2="51" stroke="#facc15" strokeWidth="1.8" />
            <line x1="84" y1="46" x2="86" y2="51" stroke="#facc15" strokeWidth="1.8" />

            {/* Golden reins to reindeer */}
            <path
              d="M89 26 Q112 32 134 27"
              stroke="#fde047"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M96 40 Q120 40 144 35"
              stroke="#fde047"
              strokeWidth="1"
              opacity="0.85"
              fill="none"
            />

            {/* Back Reindeer */}
            <g transform="translate(118, 16) scale(0.9)">
              <ellipse cx="18" cy="22" rx="10" ry="5.5" fill="#92400e" />
              <path d="M25 19 L30 11" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="32" cy="11" rx="4.5" ry="3.2" fill="#92400e" />
              {/* Antlers */}
              <path d="M30 8 L28 2 M28 5 L25 4 M32 8 L33 2" stroke="#d97706" strokeWidth="1.3" strokeLinecap="round" />
              {/* Running legs */}
              <path d="M12 26 L7 34 M16 26 L15 35 M23 26 L28 33 M26 25 L33 30" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
              {/* Tail */}
              <circle cx="8" cy="20" r="2" fill="#fef3c7" />
            </g>

            {/* Lead Reindeer (Rudolph with glowing red nose!) */}
            <g transform="translate(148, 12)">
              <ellipse cx="18" cy="22" rx="10.5" ry="5.8" fill="#b45309" />
              <path d="M25 19 L31 11" stroke="#b45309" strokeWidth="4.2" strokeLinecap="round" />
              <ellipse cx="33" cy="11" rx="4.8" ry="3.4" fill="#b45309" />
              {/* Red scarf/collar */}
              <path d="M25 17 L30 15" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" />
              {/* Antlers */}
              <path d="M31 8 L29 1.5 M29 5 L26 4 M33 8 L34.5 1.5" stroke="#fbbf24" strokeWidth="1.4" strokeLinecap="round" />
              {/* Running legs */}
              <path d="M12 26 L6 35 M16 26 L15 36 M23 26 L29 34 M26 25 L34 30" stroke="#92400e" strokeWidth="2.3" strokeLinecap="round" />
              {/* Tail */}
              <circle cx="7.5" cy="20" r="2.2" fill="#fef3c7" />
              {/* Rudolph's glowing red nose */}
              <circle cx="38.2" cy="11.2" r="4.5" fill="#ef4444" opacity="0.35" className="animate-pulse" />
              <circle cx="38.2" cy="11.2" r="2.1" fill="#ef4444" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
