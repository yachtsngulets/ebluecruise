/** Illustrated placeholder until real yacht photos are uploaded. */
export function YachtArt({ variant = 0, className = "" }: { variant?: number; className?: string }) {
  const skies = [
    ["#0b4f8a", "#1679c2"],
    ["#0a2e4f", "#f2802a"],
    ["#1679c2", "#e3f0fa"],
    ["#0a2e4f", "#1679c2"],
  ];
  const [a, b] = skies[variant % skies.length];
  const id = `sky${variant % skies.length}`;
  return (
    <svg viewBox="0 0 400 240" className={className} role="img" aria-label="Gulet illustration" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${id})`} />
      <circle cx="320" cy="70" r="28" fill="#f5c518" opacity="0.9" />
      <path d="M0 170 Q100 150 200 168 T400 162 V240 H0Z" fill="#0b4f8a" opacity="0.55" />
      {/* hull */}
      <path d="M95 165 L300 165 L285 188 Q200 196 112 188 Z" fill="#fdfaf3" />
      <path d="M112 188 Q200 196 285 188 L281 193 Q200 201 116 193 Z" fill="#8a5a2b" />
      {/* cabin */}
      <rect x="150" y="150" width="105" height="15" rx="3" fill="#f7f0e1" />
      {/* masts and sails */}
      <line x1="170" y1="150" x2="170" y2="62" stroke="#3b2a1a" strokeWidth="3" />
      <line x1="235" y1="150" x2="235" y2="80" stroke="#3b2a1a" strokeWidth="3" />
      <path d="M172 68 L172 146 L222 146 Z" fill="#fff" opacity="0.92" />
      <path d="M237 86 L237 146 L275 146 Z" fill="#fff" opacity="0.85" />
      <path d="M0 196 Q100 182 200 198 T400 192 V240 H0Z" fill="#061a2e" opacity="0.55" />
    </svg>
  );
}
