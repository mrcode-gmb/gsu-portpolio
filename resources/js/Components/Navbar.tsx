import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';

const DARK = '#003c1e';
const GOLD = '#0078b4';

const Svg = ({ d, size = 20, cls = '' }: { d: string; size?: number; cls?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={cls} aria-hidden="true"><path d={d} /></svg>
);
const IconChev = ({ s = 18 }: { s?: number }) => <Svg size={s} d="M9 18l6-6-6-6" />;
const IconMenu = ({ s = 22 }: { s?: number }) => <Svg size={s} d="M3 12h18M3 6h18M3 18h18" />;
const IconX = ({ s = 22 }: { s?: number }) => <Svg size={s} d="M18 6L6 18M6 6l12 12" />;
const IconGrad = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5" />;

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Administration', href: '/administration' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/#admissions' },
  { label: 'News', href: '/news' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-xl' : ''}`}
      style={{ background: scrolled ? 'rgba(15,74,38,0.97)' : DARK, backdropFilter: 'blur(10px)' }}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <img src="/images/images.jpeg" alt="GSU Logo" className="h-10 w-auto rounded-full" />
          <div className="hidden sm:block">
            <div className="text-white font-bold text-sm leading-tight">Gombe State University</div>
            <div className="text-xs opacity-80" style={{ color: '#8ecdf5' }}>Est. 2004 · Tudun Wada, Gombe</div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map(n => (
            <li key={n.label}>
              <Link href={n.href} className="text-white/90 hover:text-blue-300 px-3 py-2 text-sm font-medium rounded transition-colors duration-200">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/#admissions" className="hidden md:flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full transition-all hover:opacity-90"
            style={{ background: GOLD, color: 'white' }}>
            <IconGrad s={16} /> Apply Now
          </Link>
          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2 rounded" aria-label="Menu">
            {open ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 pb-3" style={{ background: DARK }}>
          {navItems.map(n => (
            <Link key={n.label} href={n.href} onClick={() => setOpen(false)}
              className="flex items-center justify-between px-6 py-3 text-white/90 hover:text-blue-300 text-sm border-b border-white/5 transition-colors">
              {n.label}<IconChev />
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
