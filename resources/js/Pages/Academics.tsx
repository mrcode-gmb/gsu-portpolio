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
const IconBook  = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2zM22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />;
const IconFlask = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M9 3h6M8 3l-3 18h14L16 3M5 12h14" />;
const IconAward = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M12 15a6 6 0 100-12 6 6 0 000 12zM8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />;
const IconGlobe = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />;
const IconUsers = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />;
const IconBuilding = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10" />;

const faculties = [
  { name: 'Faculty of Sciences', Icon: IconFlask, depts: ['Biological Sciences', 'Chemistry', 'Computer Science', 'Mathematics', 'Physics', 'Geology', 'Microbiology', 'Biochemistry', 'Statistics'] },
  { name: 'Arts & Social Sciences', Icon: IconBook, depts: ['Accounting', 'Business Administration', 'Economics', 'English', 'History', 'Political Science', 'Sociology', 'Public Administration'] },
  { name: 'Medicine & Health', Icon: IconAward, depts: ['Anatomy', 'Physiology', 'Medical Biochemistry', 'Nursing', 'Human Nutrition', 'Public Health', 'Radiography'] },
  { name: 'Environmental Sci', Icon: IconGlobe, depts: ['Geography', 'Urban & Regional Planning', 'Architecture', 'Quantity Surveying'] },
  { name: 'Faculty of Education', Icon: IconUsers, depts: ['Educational Foundations', 'Science Education', 'Arts Education'] },
  { name: 'Faculty of Law', Icon: IconBuilding, depts: ['Private Law', 'Public Law'] },
];

const academicPrograms = [
  { title: "UNDERGRADUATE STUDIES", desc: "Our undergraduate programmes are designed to provide students with a strong foundation in their chosen fields, fostering critical thinking and practical skills.", img: "/images/medical collecge .jpeg" },
  { title: "POSTGRADUATE STUDIES", desc: "Advanced studies leading to PGD, Master's, and Doctorate degrees, emphasizing research and specialized expertise.", img: "/images/Fac-of-Pharm-Side-1060x460.jpeg" },
  { title: "REMEDIAL & PRE-DEGREE", desc: "Special programmes to help students bridge academic gaps and prepare for full-time degree entry.", img: "/images/gsu main libary.jpeg" },
];

export default function Academics({ auth }: PageProps) {
  return (
    <MainLayout auth={auth}>
      <Head title="Academics — Gombe State University" />

      {/* HERO BANNER */}
      <div className="relative overflow-hidden py-20" style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-8">
            <Link href="/" className="flex items-center gap-1 hover:text-white transition"><IconHome /> Home</Link>
            <IconChev s={14} /><span className="text-white">Academics</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>
            Academic Excellence
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Explore our diverse range of programmes across multiple faculties, designed to prepare you for the challenges of the 21st century.
          </p>
        </div>
      </div>

      {/* PROGRAMS */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {academicPrograms.map((prog, i) => (
            <div key={i} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
               <div className="h-64 overflow-hidden">
                  <img src={prog.img} alt={prog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               </div>
               <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-lg font-black mb-4" style={{ color: G }}>{prog.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">{prog.desc}</p>
                  <a href="#" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: GOLD }}>
                     Learn More <IconChev s={14} />
                  </a>
               </div>
            </div>
          ))}
        </div>

        {/* FACULTIES & DEPARTMENTS */}
        <div className="mb-10">
           <div className="flex items-center gap-3 mb-10">
              <div style={{ width: 56, height: 4, background: `linear-gradient(90deg,${G},${GOLD})`, borderRadius: 2 }} />
              <h2 className="text-3xl font-black" style={{ color: G, fontFamily: "'Playfair Display',serif" }}>Faculties & Departments</h2>
           </div>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {faculties.map((fac, i) => (
                <Link 
                  key={i} 
                  href={`/faculties/${fac.name.toLowerCase().includes('science') && !fac.name.toLowerCase().includes('environmental') ? 'science' : 'other'}`}
                  className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-green-300 hover:shadow-lg transition-all group"
                >
                   <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-2xl bg-green-50 text-green-700 group-hover:bg-green-700 group-hover:text-white transition-colors">
                         <fac.Icon s={24} />
                      </div>
                      <h3 className="font-bold text-gray-900 group-hover:text-green-700 transition">{fac.name}</h3>
                   </div>
                   <ul className="space-y-2 mb-6">
                      {fac.depts.slice(0, 5).map((dept, j) => (
                        <li key={j} className="text-sm text-gray-500 flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-green-200" />
                           {dept}
                        </li>
                      ))}
                      {fac.depts.length > 5 && <li className="text-xs text-gray-400 italic">+{fac.depts.length - 5} more...</li>}
                   </ul>
                   <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                      <span className="text-[10px] font-black text-gold-600 uppercase">View Details</span>
                      <IconChev s={14} cls="text-gold-600" />
                   </div>
                </Link>
              ))}
           </div>
        </div>
      </section>
    </MainLayout>
  );
}
