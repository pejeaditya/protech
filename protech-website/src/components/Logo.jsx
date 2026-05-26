export default function Logo() {
  return (
    <svg viewBox="0 0 100 100" className="w-11 h-11 transform group-hover:scale-105 transition-transform">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="wrenchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
      <path
        d="M10,35 C10,20 40,15 70,15 C85,15 90,25 90,30 L90,32 C90,37 80,42 70,42 C40,42 30,50 30,65"
        fill="none"
        stroke="url(#logoGrad)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M30,58 L50,58 C65,58 70,68 70,78 L70,82"
        fill="none"
        stroke="url(#logoGrad)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="80" cy="20" r="8" fill="url(#wrenchGrad)" />
      <circle cx="20" cy="80" r="8" fill="url(#wrenchGrad)" />
      <polygon points="50,65 58,78 42,78" fill="url(#wrenchGrad)" />
      <polygon points="50,45 55,54 45,54" fill="#3b82f6" />
    </svg>
  );
}
