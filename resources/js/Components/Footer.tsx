import { Link } from '@inertiajs/react';

const GOLD = '#0078b4';

const Svg = ({ d, size = 20, cls = '' }: { d: string; size?: number; cls?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={cls} aria-hidden="true"><path d={d} /></svg>
);
const IconMapPin = ({ s = 13 }: { s?: number }) => <Svg size={s} d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 7a3 3 0 100 6 3 3 0 000-6z" />;
const IconPhone = ({ s = 13 }: { s?: number }) => <Svg size={s} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.15 12 19.79 19.79 0 011.05 3.4 2 2 0 013 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16z" />;
const IconMail = ({ s = 13 }: { s?: number }) => <Svg size={s} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm18 2l-10 7L2 6" />;
const IconGlobe = ({ s = 13 }: { s?: number }) => <Svg size={s} d="M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />;

const socialLinks = [
  { label: 'Facebook', initial: 'f' },
  { label: 'Twitter', initial: 't' },
  { label: 'LinkedIn', initial: 'in' },
  { label: 'YouTube', initial: 'yt' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0a2e18' }} className="text-white pt-14 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/images.jpeg" alt="GSU Logo" className="h-14 w-auto" />
            <div>
              <div className="font-bold text-sm">Gombe State University</div>
              <div className="text-xs" style={{ color: '#8ecdf5', opacity: 0.9 }}>Est. 2004</div>
            </div>
          </div>
          <p className="text-white/60 text-xs leading-relaxed">Tudun Wada, Gombe State, Nigeria. Committed to academic excellence, research, and national development.</p>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-4" style={{ color: '#8ecdf5' }}>Quick Links</h4>
          {[
            { l: 'About GSU', h: '/#about' },
            { l: 'Academic Programmes', h: '/academics' },
            { l: 'Admissions', h: '/#admissions' },
            { l: 'News', h: '/news' },
            { l: 'Events', h: '/events' },
          ].map(link => (
            <Link key={link.l} href={link.h} className="block text-white/60 hover:text-white text-xs mb-2 transition-colors">{link.l}</Link>
          ))}
        </div>
        <div>
          <h4 className="font-bold text-sm mb-4" style={{ color: '#8ecdf5' }}>Faculties</h4>
          {['Sciences', 'Arts & Social Sciences', 'Medicine & Health', 'Environmental Sciences', 'Education', 'Law'].map(l => (
            <Link key={l} href="/academics" className="block text-white/60 hover:text-white text-xs mb-2 transition-colors">{l}</Link>
          ))}
        </div>
        <div id="contact">
          <h4 className="font-bold text-sm mb-4" style={{ color: '#8ecdf5' }}>Contact Us</h4>
          <div className="text-white/60 text-xs space-y-2 mb-5">
            <div className="flex items-center gap-2"><IconMapPin /> Tudun Wada, Gombe</div>
            <div className="flex items-center gap-2"><IconPhone /> +234 803 000 0000</div>
            <div className="flex items-center gap-2"><IconMail /> info@gsu.edu.ng</div>
            <div className="flex items-center gap-2"><IconGlobe /> www.gsu.edu.ng</div>
          </div>
          <div className="flex gap-3">
            {socialLinks.map(s => (
              <a key={s.label} href="#" aria-label={s.label}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all hover:scale-110 hover:opacity-90"
                style={{ background: GOLD, color: 'white' }}>{s.initial}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-5 max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="text-white/40 text-xs">© 2026 Gombe State University. All rights reserved.</p>
        <p className="text-white/40 text-xs">NUC Accredited · ISO Certified</p>
      </div>
    </footer>
  );
}
