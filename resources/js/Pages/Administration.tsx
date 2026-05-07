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

const principalOfficers = [
  { role: 'Vice Chancellor', name: 'Prof. Sani Ahmad Yauta', img: '/images/Prof.-sani ahmad yauta current vs.jpeg', bio: 'Prof. Yauta is a distinguished academic and administrator currently serving as the Vice Chancellor of Gombe State University.' },
  { role: 'Deputy VC (Admin)', name: 'Prof. Mahmoud Umar', img: '/images/Prof Mahmoud Umar.jpg', bio: 'Prof. Mahmoud Umar serves as the Deputy Vice Chancellor for Administration, overseeing the administrative functions and institutional governance.' },
  { role: 'Registrar', name: 'Dr. Abubakar Aliyu Bafeto', img: '/images/Dr. ABUBAKAR ALIYU BAFETO Registrar, Gombe State University.jpg', bio: 'Dr. Abubakar Aliyu Bafeto serves as the Registrar, managing records, admissions, and general administration.' },
  { role: 'Bursar', name: 'Mr. Jephania Shehu Tula', img: 'https://images.unsplash.com/photo-1507152832244-10d45c7eda57?w=600&q=80', bio: 'Mr. Tula manages the university\'s finances, budgeting, and accounting departments.' },
  { role: 'Librarian', name: 'Mal. Umar Muhammad Modibbo', img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=600&q=80', bio: 'Mal. Modibbo oversees the university library system, providing essential resources for research and learning.' },
  { role: 'Dean, Student Affairs', name: 'Dr. Sani S. Abubakar', img: '/images/Dean Student Affairs – Gombe State University.jpeg', bio: 'Dr. Abubakar oversees student welfare, campus life, and student union activities.' },
  { role: 'Dean, Faculty of Science', name: 'Prof. Hajja Gana Hamza', img: '/images/Prof. Hajja Gana Hamza, Dean Faculty of Science.jpg', bio: 'Prof. Hamza is the Dean of the Faculty of Science, responsible for academic leadership and research excellence in the sciences.' },
];

const administrativeUnits = [
  'Office of the Vice Chancellor', 'Registry Department', 'Bursary Department',
  'University Library', 'Directorate of Academic Planning', 'Internal Audit',
  'Student Affairs Division', 'Physical Planning & Development', 'Works & Maintenance',
];

export default function Administration({ auth }: PageProps) {
  return (
    <MainLayout auth={auth}>
      <Head title="Administration — Gombe State University" />

      {/* HERO BANNER */}
      <div className="relative overflow-hidden py-20" style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-8">
            <Link href="/" className="flex items-center gap-1 hover:text-white transition"><IconHome /> Home</Link>
            <IconChev s={14} /><span className="text-white">Administration</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>
            University Administration
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Leading with vision and integrity. Meet the team steering Gombe State University towards academic excellence.
          </p>
        </div>
      </div>

      {/* PRINCIPAL OFFICERS */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black mb-4" style={{ color: G, fontFamily: "'Playfair Display',serif" }}>Principal Officers</h2>
          <div className="w-16 h-1 mx-auto rounded" style={{ background: GOLD }} />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {principalOfficers.map((po, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="h-80 overflow-hidden relative">
                <img src={po.img} alt={po.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-8">
                <div className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: GOLD }}>{po.role}</div>
                <h3 className="text-xl font-black text-gray-900 mb-4">{po.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{po.bio}</p>
                <div className="flex gap-4">
                    <button className="text-sm font-bold transition-colors" style={{ color: G }}>View Full Profile →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADMINISTRATIVE UNITS */}
      <section className="py-20" style={{ background: '#f8fdf9' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4" style={{ color: G, fontFamily: "'Playfair Display',serif" }}>Administrative Units</h2>
            <p className="text-gray-500 text-sm">Key departments and directorates supporting the university operations.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            {administrativeUnits.map((unit, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-green-300 transition-colors cursor-pointer shadow-sm">
                <span className="font-semibold text-gray-800 text-sm">{unit}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-green-600"><IconChev /></span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
