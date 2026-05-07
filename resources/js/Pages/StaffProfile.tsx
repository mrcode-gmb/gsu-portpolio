import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import MainLayout from '@/Layouts/MainLayout';
import { Staff } from '@/data/academicData';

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
const IconMail  = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" />;

import { academicData } from '@/data/academicData';

export default function StaffProfile({ auth, id }: PageProps & { id: string }) {
  // Flatten all staff from all departments in all faculties
  const allStaff = academicData.flatMap(f => 
    f.departments.flatMap(d => [d.hod, ...d.staff])
  );
  
  const staff = allStaff.find(s => s.id === id);

  if (!staff) return (
    <MainLayout auth={auth}>
       <div className="py-20 text-center">Staff member not found</div>
    </MainLayout>
  );

  return (
    <MainLayout auth={auth}>
      <Head title={`${staff.name} — Staff Profile`} />

      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4">
           {/* BREADCRUMB */}
           <nav className="flex items-center gap-2 text-gray-400 text-xs mb-8">
              <Link href="/" className="hover:text-green-700 transition">Home</Link>
              <IconChev s={10} />
              <Link href="/academics" className="hover:text-green-700 transition">Staff Directory</Link>
              <IconChev s={10} />
              <span className="text-gray-600 font-bold">{staff.name}</span>
           </nav>

           <div className="grid lg:grid-cols-4 gap-8">
              {/* LEFT SIDEBAR: PROFILE CARD */}
              <div className="lg:col-span-1 space-y-6">
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4">
                       <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-6">
                          <img src={staff.img} alt={staff.name} className="w-full h-full object-cover" />
                       </div>
                       
                       <div className="space-y-1">
                          <div className="py-3 border-b border-gray-50">
                             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Title</p>
                             <p className="text-sm font-bold text-gray-700">{staff.title}</p>
                          </div>
                          <div className="py-3 border-b border-gray-50">
                             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Name</p>
                             <p className="text-sm font-bold text-gray-700">{staff.name}</p>
                          </div>
                          <div className="py-3 border-b border-gray-50">
                             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Gender</p>
                             <p className="text-sm font-bold text-gray-700">{staff.gender}</p>
                          </div>
                       </div>
                    </div>
                    <div className="bg-green-700 p-4 flex items-center justify-center gap-2 text-white text-xs font-black">
                       <IconMail s={14} /> CONTACT STAFF
                    </div>
                 </div>
              </div>

              {/* MAIN CONTENT: INFORMATION */}
              <div className="lg:col-span-3 space-y-8">
                 {/* BASIC INFORMATION */}
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                       <h3 className="text-sm font-black text-gray-700 uppercase tracking-wider">Basic Information</h3>
                    </div>
                    <div className="divide-y divide-gray-50">
                       <div className="grid grid-cols-3 px-6 py-4">
                          <span className="text-xs font-bold text-gray-400">University Email</span>
                          <span className="text-xs font-black text-green-700 col-span-2">{staff.email}</span>
                       </div>
                       <div className="grid grid-cols-3 px-6 py-4">
                          <span className="text-xs font-bold text-gray-400">Position</span>
                          <span className="text-xs font-bold text-gray-700 col-span-2">{staff.position}</span>
                       </div>
                       <div className="grid grid-cols-3 px-6 py-4">
                          <span className="text-xs font-bold text-gray-400">Qualification</span>
                          <span className="text-xs font-bold text-gray-700 col-span-2">{staff.qualification}</span>
                       </div>
                       <div className="grid grid-cols-3 px-6 py-4">
                          <span className="text-xs font-bold text-gray-400">Specialization</span>
                          <span className="text-xs font-bold text-gray-700 col-span-2">{staff.specialization}</span>
                       </div>
                    </div>
                 </div>

                 {/* EDUCATIONAL BACKGROUND */}
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                       <h3 className="text-sm font-black text-gray-700 uppercase tracking-wider">Educational Background</h3>
                    </div>
                    <div className="p-6">
                       <p className="text-sm text-gray-600 leading-relaxed">
                          {staff.educationalBackground}
                       </p>
                    </div>
                 </div>

                 {/* PUBLICATIONS */}
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                       <h3 className="text-sm font-black text-gray-700 uppercase tracking-wider">Publications</h3>
                    </div>
                    <div className="p-6">
                       <ul className="space-y-4">
                          {staff.publications.map((pub, i) => (
                            <li key={i} className="flex gap-4 p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition">
                               <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center font-black text-xs shrink-0">
                                  {i + 1}
                               </div>
                               <p className="text-sm text-gray-700 font-bold leading-snug">{pub}</p>
                            </li>
                          ))}
                          {staff.publications.length === 0 && <p className="text-xs text-gray-400 italic">No publications listed.</p>}
                       </ul>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </MainLayout>
  );
}
