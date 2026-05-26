export default function ServiceVisual({ type }) {
  switch (type) {
    case 'fixtures':
      return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[320px] h-auto">
          <rect x="20" y="160" width="260" height="30" rx="4" fill="#334155" />
          <rect x="40" y="80" width="50" height="80" fill="#475569" stroke="#64748b" strokeWidth="2" />
          <rect x="210" y="80" width="50" height="80" fill="#475569" stroke="#64748b" strokeWidth="2" />
          <rect x="90" y="110" width="120" height="50" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2" />
          <path d="M 80,70 L 100,110 L 90,110 Z" fill="#ef4444" />
          <path d="M 220,70 L 200,110 L 210,110 Z" fill="#ef4444" />
          <text x="150" y="50" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#64748b">
            FIXTURING ALIGNMENT
          </text>
        </svg>
      );
    case 'dies':
      return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[320px] h-auto">
          <rect x="50" y="20" width="200" height="30" rx="2" fill="#475569" />
          <rect x="110" y="50" width="80" height="40" fill="#334155" stroke="#475569" strokeWidth="2" />
          <rect x="50" y="150" width="200" height="30" rx="2" fill="#475569" />
          <rect x="90" y="110" width="120" height="40" fill="#1e293b" />
          <path d="M 110,110 L 110,130 L 190,130 L 190,110" fill="none" stroke="#64748b" strokeWidth="3" />
          <line x1="70" y1="50" x2="70" y2="150" stroke="#94a3b8" strokeWidth="6" strokeDasharray="4,2" />
          <line x1="230" y1="50" x2="230" y2="150" stroke="#94a3b8" strokeWidth="6" strokeDasharray="4,2" />
          <text x="150" y="195" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#64748b">
            PRESS TOOL ALIGNMENT
          </text>
        </svg>
      );
    case 'casting':
      return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[320px] h-auto">
          <rect x="30" y="30" width="100" height="140" fill="rgba(148, 163, 184, 0.2)" stroke="#475569" strokeWidth="2" />
          <rect x="170" y="30" width="100" height="140" fill="rgba(148, 163, 184, 0.2)" stroke="#475569" strokeWidth="2" />
          <path d="M 130,50 C 140,50 140,90 130,100" fill="none" stroke="#ef4444" strokeWidth="6" />
          <path d="M 170,50 C 160,50 160,90 170,100" fill="none" stroke="#ef4444" strokeWidth="6" />
          <rect x="90" y="80" width="40" height="15" fill="#334155" />
          <rect x="170" y="80" width="40" height="15" fill="#334155" />
          <text x="150" y="195" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#64748b">
            GRAVITY DIE ASSEMBLY
          </text>
        </svg>
      );
    case 'fabrication':
      return (
        <svg viewBox="0 0 300 220" className="w-full max-w-[320px] h-auto">
          <rect x="40" y="140" width="220" height="20" fill="#334155" />
          <rect x="60" y="80" width="30" height="60" fill="#475569" />
          <rect x="210" y="80" width="30" height="60" fill="#475569" />
          <rect x="80" y="60" width="140" height="20" fill="#334155" />
          <path d="M 60,80 L 50,70 M 60,80 L 70,70 M 210,80 L 200,70 M 210,80 L 220,70" stroke="#eab308" strokeWidth="2" />
          <text x="150" y="195" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#64748b">
            HEAVY STRUCTURAL CHASSIS
          </text>
        </svg>
      );
    default:
      return null;
  }
}
