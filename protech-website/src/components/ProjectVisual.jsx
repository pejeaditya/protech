export default function ProjectVisual({ type }) {
  switch (type) {
    case 'press':
      return (
        <svg viewBox="0 0 200 120" className="w-full h-auto">
          <path
            d="M 30,80 Q 100,20 170,80 L 150,100 Q 100,40 50,100 Z"
            fill="rgba(59, 130, 246, 0.2)"
            stroke="#3b82f6"
            strokeWidth="2"
          />
          <circle cx="100" cy="50" r="8" fill="#e11d48" />
          <text x="100" y="112" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#64748b">
            PRESS TOOL DIE PROFILE
          </text>
        </svg>
      );
    case 'cavity':
      return (
        <svg viewBox="0 0 200 120" className="w-full h-auto">
          <rect x="30" y="30" width="140" height="60" rx="4" fill="rgba(148, 163, 184, 0.1)" stroke="#475569" strokeWidth="2" />
          <path
            d="M 50,60 C 50,40 80,40 100,60 C 120,80 150,80 150,60"
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
          />
          <circle cx="100" cy="60" r="6" fill="#3b82f6" />
          <text x="100" y="112" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#64748b">
            FINISHED CAVITY SURFACE
          </text>
        </svg>
      );
    case 'pins':
      return (
        <svg viewBox="0 0 200 120" className="w-full h-auto">
          <rect x="80" y="40" width="40" height="60" fill="#64748b" />
          <rect x="90" y="10" width="20" height="30" fill="#94a3b8" />
          <line x1="50" y1="100" x2="150" y2="100" stroke="#334155" strokeWidth="4" />
          <text x="100" y="114" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#64748b">
            HARDENED PIN ASSEMBLY
          </text>
        </svg>
      );
    default:
      return null;
  }
}
