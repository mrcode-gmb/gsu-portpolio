import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import MainLayout from '@/Layouts/MainLayout';
import { Faculty } from '@/data/academicData';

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

import { academicData } from '@/data/academicData';

export default function FacultyPage({ auth, slug }: PageProps & { slug: string }) {
  const faculty = academicData.find(f => f.slug === slug);
  
  if (!faculty) return (
    <MainLayout auth={auth}>
       <div className="py-20 text-center">Faculty not found</div>
    </MainLayout>
  );

  return (
    <MainLayout auth={auth}>
      <Head title={`${faculty.name} — Gombe State University`} />

      {/* HERO BANNER */}
      <div className="relative overflow-hidden py-16" style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-6">
            <Link href="/" className="flex items-center gap-1 hover:text-white transition"><IconHome /> Home</Link>
            <IconChev s={14} />
            <Link href="/academics" className="hover:text-white transition">Academics</Link>
            <IconChev s={14} /><span className="text-white">{faculty.name}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>
            {faculty.name}
          </h1>
        </div>
      </div>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* LEFT: DEAN & ABOUT */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden mb-8 p-1">
                <img src={faculty.dean.img} alt={faculty.dean.name} className="w-full h-80 object-cover rounded-2xl" />
                <div className="p-6 text-center">
                   <h3 className="text-xl font-black" style={{ color: G }}>{faculty.dean.name}</h3>
                   <p className="text-gold-600 font-bold text-sm mb-4">Dean, {faculty.name}</p>
                   <p className="text-gray-600 text-sm leading-relaxed">{faculty.dean.bio}</p>
                </div>
             </div>

             <div className="bg-green-50 p-8 rounded-3xl">
                <h4 className="font-black mb-4" style={{ color: G }}>About Faculty</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{faculty.about}</p>
             </div>
          </div>

          {/* RIGHT: DEPARTMENTS */}
          <div className="lg:col-span-2">
             <div className="flex items-center gap-3 mb-8">
                <div style={{ width: 40, height: 4, background: GOLD, borderRadius: 2 }} />
                <h2 className="text-2xl font-black" style={{ color: G }}>Departments</h2>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                {faculty.departments.map((dept, i) => (
                  <Link 
                    key={i} 
                    href={`/departments/${dept.slug}`}
                    className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-green-300 transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                       <h4 className="font-bold text-gray-900 group-hover:text-green-700 transition">{dept.name}</h4>
                       <IconChev s={16} cls="text-gray-300 group-hover:text-green-500" />
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2">{dept.about}</p>
                    <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-gray-200" />
                       <span className="text-[10px] font-bold text-gray-400">HOD: {dept.hod.name}</span>
                    </div>
                  </Link>
                ))}
             </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
