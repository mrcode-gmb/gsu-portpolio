import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import MainLayout from '@/Layouts/MainLayout';

const G    = '#005a2d';
const GOLD = '#0078b4';
const DARK = '#003c1e';

const Svg = ({ d, size = 20, cls = '' }: { d: string; size?: number; cls?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={cls} aria-hidden="true"><path d={d} /></svg>
);
const IconChev  = ({ s = 18 }: { s?: number }) => <Svg size={s} d="M9 18l6-6-6-6" />;
const IconHome  = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10" />;
const IconMapPin = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 7a3 3 0 100 6 3 3 0 000-6z" />;
const IconClock = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />;

const allEvents = [
  { id: 1, d: '15', m: 'May', title: '2026 Convocation Ceremony', time: '09:00 AM', loc: 'GSU Main Auditorium', desc: 'The 2026 Convocation Ceremony for all graduating students. Join us in celebrating our newest alumni.' },
  { id: 2, d: '22', m: 'May', title: 'International Research Symposium', time: '10:00 AM', loc: 'Senate Building', desc: 'A gathering of international researchers to share insights on sustainable development and innovation.' },
  { id: 3, d: '01', m: 'Jun', title: 'Faculty Science Exhibition', time: '11:00 AM', loc: 'Science Complex', desc: 'Students from the Faculty of Science showcase their projects and scientific breakthroughs.' },
  { id: 4, d: '10', m: 'Jun', title: 'Alumni Homecoming 2026', time: '02:00 PM', loc: 'University Sports Centre', desc: 'Welcome back, alumni! A day of networking, reminiscing, and supporting our great institution.' },
  { id: 5, d: '15', m: 'Jun', title: 'Public Lecture: Future of AI', time: '11:00 AM', loc: 'New Library Hall', desc: 'A deep dive into how Artificial Intelligence will shape the future of education and industry in Nigeria.' },
  { id: 6, d: '20', m: 'Jun', title: 'Vice Chancellor\'s Cup (Final)', time: '04:00 PM', loc: 'University Sports Complex', desc: 'The grand finale of the annual inter-faculty football competition.' },
];

export default function Events({ auth }: PageProps) {
  return (
    <MainLayout auth={auth}>
      <Head title="Events — Gombe State University" />

      {/* HERO BANNER */}
      <div className="relative overflow-hidden py-20" style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-8">
            <Link href="/" className="flex items-center gap-1 hover:text-white transition"><IconHome /> Home</Link>
            <IconChev s={14} /><span className="text-white">Events</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>
            University Events
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Never miss an important date. From academic symposiums to campus festivals, discover what's happening at GSU.
          </p>
        </div>
      </div>

      {/* EVENTS LIST */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {allEvents.map(e => (
            <div key={e.id} className="flex gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
              <div className="flex-shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center text-white font-bold"
                style={{ background: `linear-gradient(135deg, ${G} 0%, ${DARK} 100%)` }}>
                <span className="text-2xl leading-none">{e.d}</span>
                <span className="text-sm uppercase tracking-wider">{e.m}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-xl mb-2 group-hover:text-green-800 transition-colors">{e.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1.5"><IconClock s={16}/> {e.time}</span>
                  <span className="flex items-center gap-1.5"><IconMapPin s={16}/> {e.loc}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{e.desc}</p>
                <Link href={`/events/${e.id}`} className="inline-flex items-center gap-1 text-sm font-bold" style={{ color: GOLD }}>
                  Event Details <IconChev s={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
