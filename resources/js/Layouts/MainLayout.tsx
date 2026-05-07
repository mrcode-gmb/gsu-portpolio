import { useState, ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import ChatBot from '@/Components/ChatBot';

const G = '#005a2d';
const GOLD = '#0078b4';

const Svg = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true"><path d={d} /></svg>
);
const IconMapPin = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 7a3 3 0 100 6 3 3 0 000-6z" />;
const IconPhone = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.15 12 19.79 19.79 0 011.05 3.4 2 2 0 013 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16z" />;
const IconMail = ({ s = 16 }: { s?: number }) => <Svg size={s} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm18 2l-10 7L2 6" />;

interface Props {
  children: ReactNode;
  auth: { user: any };
}

export default function MainLayout({ children, auth }: Props) {
  return (
    <div className="min-h-screen bg-white">
      {/* TOP BAR */}
      <div style={{ background: G }} className="text-white text-xs hidden md:flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full flex justify-between items-center h-9">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><IconMapPin /> Tudun Wada, Gombe, Nigeria</span>
            <span className="flex items-center gap-1.5"><IconPhone /> +234 803 000 0000</span>
            <span className="flex items-center gap-1.5"><IconMail /> info@gsu.edu.ng</span>
          </div>
          <div className="overflow-hidden flex-1 mx-8 max-w-md">
            <div className="ticker-track text-xs opacity-80">
              Announcement: 2026/2027 Admission is Open &nbsp;&bull;&nbsp; Convocation Ceremony — May 15, 2026 &nbsp;&bull;&nbsp; Check result portal now
            </div>
          </div>
          <div className="flex items-center gap-3">
            {auth.user ? (
              <Link href={route('dashboard')} className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-xs transition">Dashboard</Link>
            ) : (
              <>
                <Link href={route('login')} className="hover:text-blue-300 transition text-xs">Login</Link>
                <Link href={route('register')} className="text-xs px-3 py-1 rounded font-semibold transition"
                  style={{ background: GOLD, color: 'white' }}>Apply Now</Link>
              </>
            )}
          </div>
        </div>
      </div>

      <Navbar />

      <main>{children}</main>

      <Footer />

      <ChatBot />
    </div>
  );
}
