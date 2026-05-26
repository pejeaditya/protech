const navLinks = [
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#simulator', label: 'Workpiece Simulator' },
  { href: '#rfq-tool', label: 'RFQ Estimator' },
  { href: '#capabilities', label: 'Machines' },
  { href: '#projects', label: 'Projects' },
];

export default function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 bg-steel-950/80 backdrop-blur-sm lg:hidden">
      <div
        className="fixed top-20 right-4 left-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-steel-900 p-6 shadow-2xl flex flex-col gap-4"
        role="dialog"
        aria-modal="true"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-lg font-bold text-slate-800 dark:text-slate-200"
            onClick={onClose}
          >
            {link.label}
          </a>
        ))}
        <hr className="border-slate-200 dark:border-slate-800 my-2" />
        <a
          href="#rfq-tool"
          className="w-full text-center py-3 bg-brand-500 text-white font-bold rounded-lg"
          onClick={onClose}
        >
          Interactive RFQ Estimator
        </a>
      </div>
    </div>
  );
}
