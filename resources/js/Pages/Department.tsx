import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import MainLayout from '@/Layouts/MainLayout';
import { Department } from '@/data/academicData';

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
const IconUser  = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />;

import { academicData } from '@/data/academicData';

export default function DepartmentPage({ auth, slug }: PageProps & { slug: string }) {
  const faculty = academicData.find(f => f.departments.some(d => d.slug === slug));
  const department = faculty?.departments.find(d => d.slug === slug);

  if (!department) return (
    <MainLayout auth={auth}>
       <div className="py-20 text-center">Department not found</div>
    </MainLayout>
  );

  const facultyName = faculty?.name || 'Faculty';

  return (
    <MainLayout auth={auth}>
      <Head title={`${department.name} — Gombe State University`} />

      {/* HERO BANNER */}
      <div className="relative overflow-hidden py-16" style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-6">
            <Link href="/" className="flex items-center gap-1 hover:text-white transition"><IconHome /> Home</Link>
            <IconChev s={14} />
            <Link href="/academics" className="hover:text-white transition">Academics</Link>
            <IconChev s={14} /><span className="text-white">{department.name}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>
            Dept. of {department.name}
          </h1>
          <p className="text-white/60 font-bold uppercase tracking-wider text-xs">{facultyName}</p>
        </div>
      </div>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* LEFT: HOD */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden mb-8">
                <div className="h-64 overflow-hidden p-1">
                   <img src={department.hod.img} alt={department.hod.name} className="w-full h-full object-cover rounded-2xl" />
                </div>
                <div className="p-6">
                   <span className="inline-block px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-[10px] font-black mb-2 uppercase">Head of Department</span>
                   <h3 className="text-xl font-black" style={{ color: G }}>{department.hod.name}</h3>
                   <p className="text-gray-500 text-sm mb-4">{department.hod.title}</p>
                   
                   <div className="space-y-3 pt-4 border-t border-gray-50">
                      <div className="flex gap-3 text-xs">
                         <span className="text-gray-400 font-bold w-20">Specialty:</span>
                         <span className="text-gray-700">{department.hod.specialization}</span>
                      </div>
                      <div className="flex gap-3 text-xs">
                         <span className="text-gray-400 font-bold w-20">Email:</span>
                         <span className="text-green-700 font-bold">{department.hod.email}</span>
                      </div>
                   </div>
                   
                   <Link 
                     href={`/staff/${department.hod.id}`}
                     className="mt-6 w-full py-3 rounded-xl bg-gray-900 text-white text-xs font-black flex items-center justify-center gap-2 hover:bg-gray-800 transition"
                   >
                     View Academic Profile <IconChev s={12} />
                   </Link>
                </div>
             </div>

             <div className="bg-green-50 p-8 rounded-3xl">
                <h4 className="font-black mb-4" style={{ color: G }}>Departmental Objectives</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{department.about}</p>
             </div>
          </div>

          {/* RIGHT: STAFF LIST */}
          <div className="lg:col-span-2">
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   <div style={{ width: 40, height: 4, background: GOLD, borderRadius: 2 }} />
                   <h2 className="text-2xl font-black" style={{ color: G }}>Academic Staff</h2>
                </div>
                <span className="text-xs font-bold text-gray-400">{department.staff.length + 1} Members</span>
             </div>

             <div className="space-y-4">
                {/* HOD again in list or just staff */}
                {[department.hod, ...department.staff].map((member, i) => (
                  <Link 
                    key={i} 
                    href={`/staff/${member.id}`}
                    className="group flex items-center gap-6 bg-white p-4 rounded-2xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                       <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                       <h4 className="font-bold text-gray-900 group-hover:text-green-700 transition">{member.name}</h4>
                       <p className="text-xs text-gray-500">{member.position} — {member.specialization}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-[10px] font-black text-gold-600 bg-gold-50 px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition">
                       VIEW PROFILE <IconChev s={12} />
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
