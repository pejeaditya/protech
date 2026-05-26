import { Calculator, Menu, Moon, Sun } from 'lucide-react';
import Logo from './Logo';

const navLinks = [
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#simulator', label: 'Workpiece Simulator' },
  { href: '#rfq-tool', label: 'RFQ Estimator' },
  { href: '#capabilities', label: 'Machines' },
  { href: '#projects', label: 'Projects' },
];

export default function Navbar({ onToggleTheme, onToggleMobileMenu }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-steel-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <Logo />
          </div>
          <div className="flex flex-col">
            <span className="font-tech text-xl font-black tracking-widest text-steel-900 dark:text-white leading-none">
              PRO - TECH
            </span>
            <span className="text-xs font-bold text-slate-500 tracking-[0.25em]">SOLUTIONS</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-brand-500 dark:hover:text-brand-400 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition text-slate-600 dark:text-slate-300"
            aria-label="Toggle Theme"
          >
            <Sun className="hidden dark:block w-4 h-4" />
            <Moon className="block dark:hidden w-4 h-4" />
          </button>
          <a
            href="#rfq-tool"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-brand-900 to-brand-600 text-white font-bold text-sm px-5 py-2.5 rounded-lg shadow-lg shadow-brand-900/10 hover:shadow-brand-600/30 transition-all transform hover:-translate-y-0.5"
          >
            <Calculator className="w-4 h-4" /> Get Quote Estimator
          </a>
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
