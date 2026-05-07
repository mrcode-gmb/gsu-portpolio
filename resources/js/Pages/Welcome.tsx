import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import MainLayout from '@/Layouts/MainLayout';

const G = '#005a2d';
const GOLD = '#0078b4';
const DARK = '#003c1e';

// ── Icons ──
const Svg = ({ d, size = 20, cls = '' }: { d: string; size?: number; cls?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={cls} aria-hidden="true"><path d={d} /></svg>
);
const IconMapPin = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 7a3 3 0 100 6 3 3 0 000-6z" />;
const IconBook = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2zM22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />;
const IconUsers = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />;
const IconAward = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M12 15a6 6 0 100-12 6 6 0 000 12zM8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />;
const IconFlask = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M9 3h6M8 3l-3 18h14L16 3M5 12h14" />;
const IconBuilding = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10" />;
const IconGrad = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5" />;
const IconArrow = ({ s = 18 }: { s?: number }) => <Svg size={s} d="M5 12h14M12 5l7 7-7 7" />;
const IconChev = ({ s = 18, cls = '' }: { s?: number; cls?: string }) => <Svg size={s} d="M9 18l6-6-6-6" cls={cls} />;
const IconGlobe = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />;
const IconNews = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M4 22h14a2 2 0 002-2V7.5L14.5 2H6a2 2 0 00-2 2v4M14 2v6h6M2 15h10M2 19h10M2 11h4" />;
const IconCalendar = ({ s = 20 }: { s?: number }) => <Svg size={s} d="M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18" />;
const IconPhone = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.15 12 19.79 19.79 0 011.05 3.4 2 2 0 013 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16z" />;


// ── Data ──
const slides = [
  { bg: '/images/main gate.jpeg', tag: 'Excellence in Education', title: 'Shaping Tomorrow\'s\nLeaders Today', sub: 'Gombe State University — committed to academic excellence, innovation, and national development.' },
  { bg: '/images/gombe state university ict building.jpeg', tag: 'World-Class Research', title: 'Advancing Knowledge\nfor a Better Nigeria', sub: 'Join thousands of students pursuing cutting-edge research and professional excellence.' },
  { bg: '/images/Faculty of Science – Gombe State University.jpg', tag: 'Vibrant Campus Life', title: 'Discover, Grow &\nThrive at GSU', sub: 'Experience a rich campus culture with over 60 academic programmes and vibrant student life.' },
];

const quickLinks = [
  { Icon: IconGrad, label: 'Admissions', href: '/#admissions' },
  { Icon: IconBook, label: 'Academics', href: '/academics' },
  { Icon: IconFlask, label: 'Research', href: '#research' },
  { Icon: IconBuilding, label: 'Faculties', href: '/academics' },
  { Icon: IconNews, label: 'News', href: '/news' },
  { Icon: IconCalendar, label: 'Events', href: '/events' },
  { Icon: IconPhone, label: 'Contact', href: '#contact' },
  { Icon: IconGlobe, label: 'E-Portal', href: '#portal' },
];

const stats = [
  { value: '30,000+', label: 'Students Enrolled', Icon: IconUsers },
  { value: '60+', label: 'Academic Programmes', Icon: IconBook },
  { value: '12', label: 'Faculties & Institutes', Icon: IconBuilding },
  { value: '500+', label: 'Academic Staff', Icon: IconAward },
];

const newsItems = [
  { date: 'May 7, 2026', cat: 'Academics', title: 'Alumni Association Congratulates Prof. Mahmoud Umar', excerpt: 'The Gombe State University Alumni Association worldwide congratulates you on your historic Professorial Inaugural Lecture.', img: '/images/Prof Mahmoud Umar.jpg' },
  { date: 'May 5, 2026', cat: 'Academics', title: 'GSU Launches New School of Computing and AI Research', excerpt: 'Gombe State University has established a dedicated School of Computing.', img: '/images/gombe state university ict building.jpeg' },
  { date: 'Apr 28, 2026', cat: 'Admissions', title: '2026/2027 UTME Admission Exercise Now Open', excerpt: 'Applications are now open for the 2026/2027 academic session.', img: '/images/main gate.jpeg' },
];

const faculties = [
  { name: 'Sciences', Icon: IconFlask, count: '11 Departments' },
  { name: 'Arts & Social Sci', Icon: IconBook, count: '9 Departments' },
  { name: 'Medicine & Health', Icon: IconAward, count: '9 Departments' },
  { name: 'Environmental Sci', Icon: IconGlobe, count: '4 Departments' },
  { name: 'Education', Icon: IconUsers, count: '3 Departments' },
  { name: 'Law', Icon: IconBuilding, count: '2 Departments' },
];

const eventsItems = [
  { d: '15', m: 'May', title: '2026 Convocation Ceremony', loc: 'GSU Main Auditorium' },
  { d: '22', m: 'May', title: 'International Research Symposium', loc: 'Senate Building' },
  { d: '01', m: 'Jun', title: 'Faculty Science Exhibition', loc: 'Science Complex' },
  { d: '10', m: 'Jun', title: 'Alumni Homecoming 2026', loc: 'University Sports Centre' },
];

const principalOfficers = [
  { role: 'Vice Chancellor', name: 'Prof. Sani Ahmad Yauta', img: '/images/Prof.-sani ahmad yauta current vs.jpeg' },
  { role: 'Deputy VC (Admin)', name: 'Prof. Mahmoud Umar', img: '/images/Prof Mahmoud Umar.jpg' },
  { role: 'Dean, Faculty of Science', name: 'Prof. Hajja Gana Hamza', img: '/images/Prof. Hajja Gana Hamza, Dean Faculty of Science.jpg' },
  { role: 'Registrar', name: 'Dr. Abubakar Aliyu Bafeto', img: '/images/Dr. ABUBAKAR ALIYU BAFETO Registrar, Gombe State University.jpg' },
];

const academicPrograms = [
  { title: "UNDERGRADUATE STUDIES", desc: "Be part of the lucky ones to have a great opportunity to study in one of the leading universities in Nigeria.", img: "/images/medical collecge .jpeg" },
  { title: "REMEDIAL SCIENCE", desc: "Unlock your future with our 1-Year Remedial Science Program at Gombe State University.", img: "/images/Fac-of-Pharm-Side-1060x460.jpeg" },
  { title: "POSTGRADUATE STUDIES", desc: "A wide range of graduate programs leading to Master's and Doctor of Philosophy degrees are offered.", img: "/images/gsu main libary.jpeg" },
];

const financialHighlights = [
  { year: "2025", title: "Approved Annual Budget", size: "3.2 MB" },
  { year: "2024", title: "Audited Financial Report", size: "2.4 MB" },
  { year: "2023", title: "Annual Financial Summary", size: "1.8 MB" },
];

export default function Welcome({ auth }: PageProps) {
  const [slide, setSlide] = useState(0);
  const [newsSlide, setNewsSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  const sl = slides[slide];

  return (
    <MainLayout auth={auth}>
      <Head title="Welcome — Gombe State University" />

      {/* HERO */}
      <section className="relative h-[90vh] min-h-[560px] overflow-hidden">
        {slides.map((sl2, i) => (
          <div key={i} className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: i === slide ? 1 : 0 }}>
            <img src={sl2.bg} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(15,74,38,0.88) 0%,rgba(0,0,0,0.55) 100%)' }} />
          </div>
        ))}
        <div className="relative z-10 flex flex-col items-start justify-center h-full max-w-7xl mx-auto px-6 lg:px-8">
          <span key={`tag-${slide}`} className="animate-fadeUp inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
            style={{ background: GOLD, color: 'white' }}>{sl.tag}</span>
          <h1 key={`h1-${slide}`} className="animate-fadeUp-delay text-white text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5 max-w-2xl"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            {sl.title.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}
          </h1>
          <p key={`p-${slide}`} className="animate-fadeUp-delay2 text-white/80 text-base lg:text-lg max-w-xl mb-8 leading-relaxed">{sl.sub}</p>
          <div className="animate-fadeUp-delay2 flex flex-wrap gap-3">
            <a href="/#admissions" className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
              style={{ background: GOLD, color: 'white' }}>
              Start Your Application <IconArrow s={16} />
            </a>
            <a href="#about" className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border-2 border-white/50 text-white hover:bg-white/10 transition-all">
              Discover GSU
            </a>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{ width: i === slide ? 28 : 10, height: 10, background: i === slide ? '#8ecdf5' : 'rgba(255,255,255,0.4)' }} />
          ))}
        </div>
      </section>

      {/* QUICK LINKS */}
      <section style={{ background: G }} className="py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1">
            {quickLinks.map(({ Icon, label, href }) => (
              <Link key={label} href={href}
                className="flex flex-col items-center gap-2 py-4 px-2 rounded-xl text-white hover:bg-white/10 transition-all group text-center">
                <span className="group-hover:scale-110 transition-transform"><Icon s={22} /></span>
                <span className="text-xs font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12" style={{ background: '#f8fdf9' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, Icon }) => (
              <div key={label} className="text-center p-6 rounded-2xl bg-white shadow-sm border border-green-50 card-hover">
                <div className="flex justify-center mb-3" style={{ color: G }}><Icon s={28} /></div>
                <div className="text-4xl font-black mb-1" style={{ color: G }}>{value}</div>
                <div className="text-sm text-gray-500 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="section-line mb-4" />
          <h2 className="text-3xl font-black mb-4" style={{ fontFamily: "'Playfair Display',serif", color: G }}>
            About Gombe State University
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Established in 2004, Gombe State University (GSU) is the premier state university in Gombe State, Nigeria.
            Located in Tudun Wada, the university is committed to providing world-class education, pioneering research,
            and community development in North-East Nigeria.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Accredited by the National Universities Commission (NUC), GSU offers over 60 undergraduate and postgraduate
            programmes across multiple faculties and institutes.
          </p>
          <Link href="/#about" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: G }}>
            Learn More <IconArrow s={16} />
          </Link>
        </div>
        <div className="relative">
          <img src="/images/gombe state university old sanate building.jpeg"
            alt="GSU Campus" className="rounded-2xl shadow-2xl w-full object-cover h-72 md:h-96" />
          <div className="absolute -bottom-4 -left-4 rounded-2xl p-4 shadow-xl font-semibold text-sm"
            style={{ background: GOLD, color: 'white' }}>
            NUC Accredited University
          </div>
        </div>
      </section>

      {/* FROM THE VC'S DESK */}
      <section className="relative overflow-hidden pt-20" style={{ background: DARK }}>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <IconGrad s={400} />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 pb-20">
            <h2 className="text-white text-3xl font-black mb-8" style={{ fontFamily: "'Playfair Display',serif" }}>
              From The Vice Chancellor's Desk
            </h2>
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-xl flex flex-col items-center justify-center font-black text-3xl text-white shadow-2xl relative overflow-hidden" 
                  >
                  G
                  <div className="absolute bottom-0 w-full h-1 bg-white/20" />
                </div>
              </div>
              <div className="space-y-6">
                <p className="text-white/90 leading-relaxed text-lg font-light italic">
                  "Our institution stands as a beacon of academic excellence in North-Eastern Nigeria, committed to fostering an environment where innovation, research, and character development thrive side-by-side."
                </p>
                <p className="text-white/70 leading-relaxed text-base font-normal">
                  Our strategic priorities are centered around cultivating global leaders, enhancing our research ecosystem, and ensuring that our graduates are equipped with the skills and integrity needed to navigate a complex, digital-driven world. We invite you to join us on this journey of discovery and transformation.
                </p>
                
                <div className="pt-6 border-t border-white/10">
                  <div className="text-white font-black text-xl tracking-tight">PROF. SANI AHMAD YAUTA</div>
                  <div className="text-blue-300 text-xs font-bold tracking-[0.2em] uppercase mt-1">Vice Chancellor / Chief Executive</div>
                </div>

                <Link href="/administration" className="inline-flex items-center gap-3 px-8 py-4 text-xs font-black tracking-widest uppercase text-white transition-all hover:bg-white hover:text-[#003c1e] rounded-sm mt-4 border border-white/20">
                  Read Full Message <IconArrow s={14} />
                </Link>
              </div>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center md:justify-end items-end h-full">
            <img 
              src="/images/Prof.-sani ahmad yauta current vs.jpeg" 
              alt="Prof. Sani Ahmad Yauta" 
              className="max-w-full h-auto object-contain md:mb-[-20px] transition-all duration-700"
              style={{ maxHeight: '550px' }}
            />
          </div>
        </div>
      </section>

      {/* PRINCIPAL OFFICERS */}
      <section id="administration" className="py-16 max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="section-line mb-3" />
            <h2 className="text-3xl font-black" style={{ fontFamily: "'Playfair Display',serif", color: G }}>Principal Officers</h2>
            <p className="text-gray-500 mt-2 text-sm">The Management Team of Gombe State University</p>
          </div>
          <Link href="/administration" className="flex items-center gap-1 text-sm font-bold hover:underline" style={{ color: G }}>
            View All Administration <IconChev />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principalOfficers.map((po, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover text-center group">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img src={po.img} alt={po.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 text-base mb-1">{po.name}</h3>
                <p className="text-xs font-semibold" style={{ color: GOLD }}>{po.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWS & EVENTS */}
      <section id="news" className="py-24" style={{ background: '#ffffff' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 relative">
            <h2 className="text-2xl font-light tracking-[0.2em] text-gray-800 uppercase mx-auto md:absolute md:left-1/2 md:-translate-x-1/2">
              News & Events
            </h2>
            <div className="hidden md:flex items-center gap-4 ml-auto">
              <button onClick={() => setNewsSlide(Math.max(0, newsSlide - 1))} className="text-gray-500 hover:text-gray-800 transition"><IconChev s={20}/></button>
              <button onClick={() => setNewsSlide(Math.min(Math.ceil(newsItems.length/2)-1, newsSlide + 1))} className="text-gray-500 hover:text-gray-800 transition"><IconChev s={20}/></button>
            </div>
          </div>
          
          <div className="overflow-hidden mb-12">
            <div className="flex transition-transform duration-500 ease-in-out" style={{transform: `translateX(-${newsSlide * 100}%)`}}>
              {Array.from({length: Math.ceil(newsItems.length / 2)}).map((_, groupIdx) => (
                <div key={groupIdx} className="w-full flex-shrink-0 flex flex-col md:flex-row gap-8">
                  {newsItems.slice(groupIdx * 2, groupIdx * 2 + 2).map((n, idx) => (
                    <div key={idx} className="w-full md:w-1/2 relative group px-2">
                      <div className="overflow-hidden aspect-[16/9] w-full relative">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center z-10" style={{background: 'rgba(0,120,180,0.3)'}}>
                           <span className="text-white text-4xl font-light">+</span>
                        </div>
                        <img src={n.img} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                      </div>
                      <div className="bg-[#f8fdf9] mx-6 -mt-10 relative z-20 p-8 shadow-sm border-t-2" style={{borderColor:GOLD}}>
                        <h3 className="font-bold text-[13px] tracking-widest uppercase leading-relaxed text-center mb-4" style={{color:GOLD}}>{n.title}</h3>
                        <p className="text-[11px] text-gray-500 italic text-center font-serif">by Infoservices &nbsp;&nbsp; {n.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link href="/news" className="inline-block px-8 py-3 text-xs font-bold tracking-widest uppercase text-white transition hover:opacity-90 rounded-sm" style={{ background: GOLD }}>
              View All News & Events
            </Link>
          </div>
        </div>
      </section>

      {/* ACADEMICS */}
      <section id="academics" className="py-20" style={{ background: '#f8fdf9' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light tracking-[0.2em] text-gray-800 uppercase mb-4">
              Academics
            </h2>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              Preparing students to make meaningful contributions to society as engaged citizens and leaders in a complex world
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {academicPrograms.map((prog, idx) => (
              <div key={idx} className="text-center group cursor-pointer">
                <div className="overflow-hidden relative aspect-square mb-6">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-80 transition-opacity duration-300 z-10 flex items-center justify-center"
                    style={{ background: GOLD }}>
                    <span className="text-white text-4xl font-light">+</span>
                  </div>
                  <img src={prog.img} alt={prog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <h3 className="font-bold text-sm tracking-widest uppercase mb-4" style={{ color: GOLD }}>
                  {prog.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed px-4">
                  {prog.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/academics" className="inline-flex items-center gap-2 font-bold text-sm hover:underline" style={{ color: G }}>
              View All Academic Programmes <IconChev />
            </Link>
          </div>
        </div>
      </section>

      {/* FINANCIAL HIGHLIGHTS */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/3">
            <div className="section-line mb-3" />
            <h2 className="text-3xl font-black mb-4" style={{ fontFamily: "'Playfair Display',serif", color: G }}>
              Financial Highlights
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Transparency and accountability are at the core of our administration. Review our annual financial reports and audited statements.
            </p>
            <a href="#" className="inline-flex items-center gap-2 font-bold text-sm hover:underline" style={{ color: GOLD }}>
              View All Reports <IconChev />
            </a>
          </div>
          <div className="md:w-2/3 grid sm:grid-cols-3 gap-4">
            {financialHighlights.map((fh, idx) => (
              <a key={idx} href="#" className="block p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white group">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-3xl font-light text-gray-300 transition-colors" style={{ color: G }}>{fh.year}</span>
                  <div className="p-2 rounded-lg bg-gray-50 text-gray-400 group-hover:bg-blue-50 transition-colors" style={{ color: GOLD }}>
                    <IconBook s={20} />
                  </div>
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-2">{fh.title}</h3>
                <p className="text-xs text-gray-400 font-medium">PDF • {fh.size}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FACULTIES */}
      <section id="faculties" className="py-16 max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="section-line mx-auto mb-3" />
          <h2 className="text-3xl font-black" style={{ fontFamily: "'Playfair Display',serif", color: G }}>Our Faculties</h2>
          <p className="text-gray-500 mt-2 text-sm">Explore world-class faculties and institutes</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {faculties.map(({ name, Icon, count }) => (
            <Link key={name} href="/academics" className="p-5 rounded-2xl text-center card-hover cursor-pointer border-2 border-transparent hover:border-green-200 bg-white shadow-sm group">
              <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform" style={{ color: G }}><Icon /></div>
              <div className="font-semibold text-sm text-gray-800 mb-1">{name}</div>
              <div className="text-xs text-gray-400">{count}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* EVENTS + ADMISSIONS */}
      <section className="py-16" style={{ background: '#f8fdf9' }}>
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
          <div id="events">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="section-line mb-3" />
                <h2 className="text-2xl font-black" style={{ fontFamily: "'Playfair Display',serif", color: G }}>Upcoming Events</h2>
              </div>
              <Link href="/events" className="text-sm font-bold hover:underline" style={{ color: G }}>View All Events →</Link>
            </div>
            <div className="flex flex-col gap-4">
              {eventsItems.map(e => (
                <div key={e.title} className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100 card-hover cursor-pointer">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-white font-bold"
                    style={{ background: G }}>
                    <span className="text-lg leading-none">{e.d}</span>
                    <span className="text-xs uppercase">{e.m}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{e.title}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                      <IconMapPin s={12} /> {e.loc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="admissions" className="rounded-2xl overflow-hidden relative min-h-[340px] flex flex-col justify-end p-8"
            style={{ background: `linear-gradient(135deg,${G} 0%,${DARK} 100%)` }}>
            <div className="absolute top-8 right-8 opacity-10" style={{ color: 'white' }}><IconGrad s={80} /></div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 w-max"
              style={{ background: GOLD, color: 'white' }}>Admissions 2026/2027</span>
            <h3 className="text-white text-2xl font-black mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>
              Begin Your Journey at GSU
            </h3>
            <p className="text-white/75 text-sm mb-6 leading-relaxed">
              Applications are now open for the 2026/2027 academic session. Join thousands of students building their future at Gombe State University.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/#admissions" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
                style={{ background: GOLD, color: 'white' }}>Apply Online <IconArrow s={15} /></Link>
              <Link href="/academics" className="px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-white/40 text-white hover:bg-white/10 transition-all">
                Check Requirements
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
