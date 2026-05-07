import { useState } from 'react';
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
const IconChev  = ({ s = 18, cls = '' }: { s?: number, cls?: string }) => <Svg size={s} d="M9 18l6-6-6-6" cls={cls} />;
const IconHome  = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10" />;
const IconSearch = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M11 17a6 6 0 100-12 6 6 0 000 12zm7 0l-3.5-3.5" />;
const IconCal   = ({ s = 14 }: { s?: number }) => <Svg size={s} d="M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18" />;
const IconTag   = ({ s = 14 }: { s?: number }) => <Svg size={s} d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01" />;

const allNews = [
  { id: 10, date: 'May 7, 2026', cat: 'Academics', title: 'Alumni Association Congratulates Prof. Mahmoud Umar on Inaugural Lecture', excerpt: 'The Gombe State University Alumni Association worldwide congratulates Prof. Mahmoud Umar on his historic Professorial Inaugural Lecture which held today. We all congratulate you and wish you the best in assisting the Vice Chancellor in steering the affairs of our great University.', img: '/images/Prof Mahmoud Umar.jpg', featured: true },
  { id: 1, date: 'May 5, 2026',  cat: 'Academics',   title: 'GSU Launches New School of Computing and AI Research', excerpt: 'Gombe State University has established a dedicated School of Computing and Artificial Intelligence, positioning the institution as a hub for tech innovation in North-East Nigeria.', img: '/images/gombe state university ict building.jpeg', featured: true },
  { id: 2, date: 'Apr 28, 2026', cat: 'Admissions',  title: '2026/2027 UTME Admission Exercise Now Open', excerpt: 'Applications are now open for the 2026/2027 academic session. Eligible candidates are encouraged to visit the e-portal to complete their applications before the deadline.', img: '/images/main gate.jpeg', featured: true },
  { id: 3, date: 'Apr 20, 2026', cat: 'Research',    title: 'Faculty of Medicine Wins Federal Research Grant', excerpt: 'The Faculty of Medicine & Health Sciences has secured federal funding worth ₦150 million for pioneering research into tropical diseases prevalent in the North-East region.', img: '/images/medical collecge .jpeg', featured: false },
  { id: 4, date: 'Apr 15, 2026', cat: 'Students',    title: 'Notice on NELFUND Refund Exercise for 2025 Session', excerpt: 'Important notice regarding student refunds for the concluded 2024/2025 session. Students are advised to update their bank details on the portal.', img: '/images/female hostel building image.jpeg', featured: false },
  { id: 5, date: 'Apr 10, 2026', cat: 'Admin',       title: 'Ban on "Signing-Out" Activities and Unauthorized Gowns', excerpt: 'The University Senate has banned all unofficial signing-out activities and unauthorized academic gowns within the university campus with immediate effect.', img: '/images/gombe state university old sanate building.jpeg', featured: false },
  { id: 6, date: 'Mar 25, 2026', cat: 'Events',      title: 'Vice Chancellor Hosts International Delegates', excerpt: 'GSU continues its global partnership expansion with new Memoranda of Understanding signed with three international universities during the Vice Chancellor\'s recent hosting of delegates.', img: '/images/gsu main libary.jpeg', featured: false },
  { id: 7, date: 'Mar 18, 2026', cat: 'Research',    title: 'GSU Research Centre Publishes 50th Journal Edition', excerpt: 'The Gombe State University Research Centre has published its 50th journal edition, featuring groundbreaking studies from faculty members across multiple disciplines.', img: '/images/Fac-of-Pharm-Side-1060x460.jpeg', featured: false },
  { id: 8, date: 'Mar 10, 2026', cat: 'Academics',   title: 'Senate Approves 5 New Postgraduate Programmes', excerpt: 'The University Senate has given approval for five new postgraduate programmes to commence from the 2026/2027 academic session.', img: '/images/Faculty of Science – Gombe State University.jpg', featured: false },
  { id: 9, date: 'Feb 28, 2026', cat: 'Students',    title: 'Student Union Government Inaugurated for 2025/2026', excerpt: 'The newly elected Student Union Government executives have been officially inaugurated in a colourful ceremony presided over by the Vice Chancellor.', img: '/images/female hostel building image.jpeg', featured: false },
];

const CATEGORIES = ['All', 'Academics', 'Admissions', 'Research', 'Students', 'Admin', 'Events'];

const catColors: Record<string, string> = {
  Academics: '#005a2d', Admissions: '#0078b4', Research: '#7c3aed',
  Students: '#d97706', Admin: '#dc2626', Events: '#0891b2', All: '#374151',
};

export default function News({ auth }: PageProps) {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = allNews.filter(n =>
    (active === 'All' || n.cat === active) &&
    (n.title.toLowerCase().includes(search.toLowerCase()) || n.excerpt.toLowerCase().includes(search.toLowerCase()))
  );

  const featured = allNews.filter(n => n.featured);

  return (
    <MainLayout auth={auth}>
      <Head title="News & Updates — Gombe State University" />

      {/* HERO BANNER */}
      <div className="relative overflow-hidden py-20" style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-8">
            <Link href="/" className="flex items-center gap-1 hover:text-white transition"><IconHome /> Home</Link>
            <IconChev s={14} /><span className="text-white">News & Updates</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>
            News & Updates
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Stay informed with the latest happenings, announcements, and stories from Gombe State University.
          </p>
        </div>
      </div>

      {/* FEATURED */}
      <section className="py-14 max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <div style={{ width: 56, height: 4, background: `linear-gradient(90deg,${G},${GOLD})`, borderRadius: 2 }} />
          <h2 className="text-2xl font-black" style={{ color: G, fontFamily: "'Playfair Display',serif" }}>Featured Stories</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {featured.map(n => (
            <div key={n.id} className="group rounded-2xl overflow-hidden bg-white shadow-md border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="overflow-hidden h-60 relative">
                <img src={n.img} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: catColors[n.cat] || G }}>{n.cat}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><IconCal /> {n.date}</span>
                  <span className="flex items-center gap-1"><IconTag /> {n.cat}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg leading-tight mb-3 group-hover:text-green-800 transition-colors">{n.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{n.excerpt}</p>
                <Link href={`/news/${n.id}`} className="inline-flex items-center gap-2 text-sm font-semibold transition-colors" style={{ color: G }}>
                  Read Full Story <IconChev s={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FILTER + SEARCH */}
      <section className="py-10" style={{ background: '#f8fdf9' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setActive(cat)}
                  className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all"
                  style={{
                    background: active === cat ? (catColors[cat] || G) : 'white',
                    color: active === cat ? 'white' : '#374151',
                    borderColor: active === cat ? (catColors[cat] || G) : '#e5e7eb',
                  }}>
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><IconSearch s={16} /></span>
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search news…"
                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:border-green-500 transition" />
            </div>
          </div>

          {/* Cards grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">No articles match your search.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(n => (
                <div key={n.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow flex flex-col">
                  <div className="overflow-hidden h-48 relative">
                    <img src={n.img} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: catColors[n.cat] || G }}>{n.cat}</span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1"><IconCal /> {n.date}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm leading-tight mb-2 flex-1 group-hover:text-green-800 transition-colors">{n.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">{n.excerpt}</p>
                    <Link href={`/news/${n.id}`} className="inline-flex items-center gap-1.5 text-xs font-bold mt-auto" style={{ color: GOLD }}>
                      Read More <IconChev s={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
