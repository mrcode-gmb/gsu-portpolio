import { useState, useRef, useEffect, KeyboardEvent } from 'react';

// ── Palette (matches Welcome.tsx) ─────────────────────────────────────
const G    = '#005a2d';
const GOLD = '#0078b4';
const DARK = '#003c1e';

// ── Staff / People database ───────────────────────────────────────────
const STAFF: Record<string, {
  name: string; role: string; dept: string;
  email?: string; bio: string; profileUrl: string; img: string;
}> = {
  abubakar: {
    name: 'Dr. Abubakar Aliyu',
    role: 'Registrar',
    dept: 'Registry',
    email: 'registrar@gsu.edu.ng',
    bio: 'Dr. Abubakar Aliyu serves as the Registrar of Gombe State University, overseeing all administrative and registry functions of the university.',
    profileUrl: '#administration',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
  },
  yauta: {
    name: 'Prof. Sani Ahmad Yauta',
    role: 'Vice Chancellor',
    dept: 'Office of the Vice Chancellor',
    email: 'vc@gsu.edu.ng',
    bio: 'Prof. Sani Ahmad Yauta is the Vice Chancellor of Gombe State University, providing visionary academic and administrative leadership.',
    profileUrl: '/administration',
    img: '/images/Prof.-sani ahmad yauta current vs.jpeg',
  },
  ahmed: {
    name: 'Prof. Sani Ahmed',
    role: 'Deputy VC (Admin)',
    dept: 'Administration',
    email: 'dvc-admin@gsu.edu.ng',
    bio: 'Prof. Sani Ahmed serves as the Deputy Vice Chancellor for Administration, managing the day-to-day administrative operations of the university.',
    profileUrl: '/administration',
    img: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=120&q=80',
  },
  mahmoud: {
    name: 'Prof. Mahmoud Umar',
    role: 'Deputy VC (Admin)',
    dept: 'Administration',
    email: 'dvc-admin@gsu.edu.ng',
    bio: 'Prof. Mahmoud Umar is the Deputy Vice Chancellor for Administration, assisting the Vice Chancellor in steering the affairs of the university.',
    profileUrl: '/administration',
    img: '/images/Prof Mahmoud Umar.jpg',
  },
};

// ── Knowledge base ────────────────────────────────────────────────────
type BotAnswer = { text: string; link?: { label: string; url: string }; card?: typeof STAFF[string] };

function resolve(input: string): BotAnswer {
  const q = input.toLowerCase().trim();

  // ── Staff lookup ──
  if (/abubakar|registrar|aliyu/.test(q) && !/yauta|mahmoud/.test(q)) {
    return {
      text: `Here is the profile for **Dr. Abubakar Aliyu**, the Registrar of Gombe State University:`,
      card: STAFF.abubakar,
      link: { label: 'View Administration Section', url: '/administration' },
    };
  }
  if (/yauta|vice.?chancellor|vc\b/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Sani Ahmad Yauta**, Vice Chancellor:`,
      card: STAFF.yauta,
      link: { label: 'View Administration Section', url: '/administration' },
    };
  }
  if (/mahmoud|umar|dvc.?admin|deputy.*admin/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Mahmoud Umar**, Deputy VC (Admin):`,
      card: STAFF.mahmoud,
      link: { label: 'View Administration Section', url: '/administration' },
    };
  }
  if (/sani|dvc.?admin|deputy.*admin/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Sani Ahmed**, Deputy VC (Admin):`,
      card: STAFF.ahmed,
      link: { label: 'View Administration Section', url: '#administration' },
    };
  }
  if (/mahmud|dvc.?acad|deputy.*acad/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Mahmud Umar**, Deputy VC (Academic):`,
      card: STAFF.umar,
      link: { label: 'View Administration Section', url: '#administration' },
    };
  }

  // ── Admissions ──
  if (/admiss|apply|application|utme|cut.?off|requirement/.test(q)) {
    return {
      text: `**Admissions 2026/2027 is now open!**\n\nTo apply:\n1. Visit the e-portal and create an account\n2. Generate an invoice and make payment\n3. Complete the online application form\n\nRequirements: At least 5 O'Level credits including English and Mathematics, and meet the UTME cut-off mark for your chosen programme.`,
      link: { label: 'Go to Admissions Section', url: '#admissions' },
    };
  }

  // ── Academics ──
  if (/programme|undergraduate|postgraduate|masters|phd|degree|course|depart/.test(q)) {
    return {
      text: `GSU offers **60+ academic programmes** across:\n\n• **Undergraduate Studies** — 12 Faculties\n• **Postgraduate Studies** — Master's & PhD programmes\n• **Remedial Science** — 1-Year bridging programme\n\nFaculties include Sciences, Medicine & Health, Law, Education, Arts & Social Sciences, Environmental Sciences, and more.`,
      link: { label: 'View Academics Section', url: '#academics' },
    };
  }

  // ── Faculties ──
  if (/faculty|facult|school|college/.test(q)) {
    return {
      text: `GSU has **12 Faculties & Institutes**:\n\n• Faculty of Sciences (11 Depts)\n• Faculty of Arts & Social Sciences (9 Depts)\n• Faculty of Medicine & Health Sciences (9 Depts)\n• Faculty of Environmental Sciences (4 Depts)\n• Faculty of Education (3 Depts)\n• Faculty of Law (2 Depts)\n\n…and more institutes.`,
      link: { label: 'View All Faculties', url: '#faculties' },
    };
  }

  // ── Fees / Tuition ──
  if (/fee|tuition|payment|pay|school.?fee/.test(q)) {
    return {
      text: `**Tuition Payment at GSU:**\n\nYou can pay your tuition fees through:\n• The **Student Portal** using Remita (online)\n• Any designated **commercial bank** using your generated payment invoice\n\nVisit the e-portal to generate your invoice first.`,
      link: { label: 'Visit E-Portal', url: '#portals' },
    };
  }

  // ── Events ──
  if (/event|convocation|ceremony|symposium|exhibition|homecoming/.test(q)) {
    return {
      text: `**Upcoming Events at GSU:**\n\n📅 **May 15** — 2026 Convocation Ceremony (GSU Main Auditorium)\n📅 **May 22** — International Research Symposium (Senate Building)\n📅 **June 01** — Faculty Science Exhibition (Science Complex)\n📅 **June 10** — Alumni Homecoming 2026 (University Sports Centre)`,
      link: { label: 'View All Events', url: '#events' },
    };
  }

  // ── Research ──
  if (/research|grant|publication|journal|lab/.test(q)) {
    return {
      text: `**Research at GSU:**\n\nGSU is committed to world-class research and innovation. The Faculty of Medicine recently won a **Federal Research Grant**. The new **School of Computing and AI Research** was also established in 2026.\n\nFor research enquiries, contact the Directorate of Research & Development.`,
      link: { label: 'Learn More', url: '#research' },
    };
  }

  // ── Contact ──
  if (/contact|phone|email|address|location|where|find/.test(q)) {
    return {
      text: `**Contact Gombe State University:**\n\n📍 Tudun Wada, Gombe State, Nigeria\n📞 +234 803 000 0000\n📧 info@gsu.edu.ng\n🌐 www.gsu.edu.ng`,
      link: { label: 'View Contact Section', url: '#contact' },
    };
  }

  // ── Portal ──
  if (/portal|login|student.?portal|e.?portal/.test(q)) {
    return {
      text: `The **GSU Student E-Portal** gives you access to:\n• Course registration\n• Results & transcripts\n• Tuition fee payment\n• Timetables & academic calendar\n\nLog in with your student ID and password.`,
      link: { label: 'Go to E-Portal', url: '#portals' },
    };
  }

  // ── About / General ──
  if (/about|history|when|founded|established|gsu|gombe/.test(q)) {
    return {
      text: `**About Gombe State University (GSU):**\n\nEstablished in **2004**, GSU is the premier state university in Gombe State, Nigeria. Located in Tudun Wada, it is **NUC Accredited** and offers world-class education to over **30,000 students** across 12 faculties and institutes.`,
      link: { label: 'Read More About GSU', url: '#about' },
    };
  }

  // ── Greeting ──
  if (/^(hi|hello|hey|good\s|morning|evening|afternoon|salaam|greet)/.test(q)) {
    return {
      text: `👋 Hello! Welcome to the **GSU Virtual Assistant**.\n\nI can help you with:\n• Finding staff profiles (e.g. "Find Dr. Abubakar")\n• Admissions information\n• Academic programmes & faculties\n• Events, fees, and contacts\n\nWhat would you like to know?`,
    };
  }

  // ── Fallback ──
  return {
    text: `I'm sorry, I couldn't find a direct answer to **"${input}"**.\n\nTry asking about:\n• A staff member (e.g. "Find Dr. Abubakar")\n• Admissions, fees, or programmes\n• Events, faculties, or contact info\n\nOr contact us at **info@gsu.edu.ng**.`,
    link: { label: 'Contact GSU', url: '#contact' },
  };
}

// ── Suggestion chips ──────────────────────────────────────────────────
const SUGGESTIONS = [
  'Find Dr. Abubakar',
  'Admissions 2026',
  'Academic Programmes',
  'Upcoming Events',
  'Contact GSU',
  'Tuition Fees',
];

// ── Types ─────────────────────────────────────────────────────────────
interface Msg { from: 'user' | 'bot'; text: string; card?: typeof STAFF[string]; link?: { label: string; url: string }; ts: number; }

// ── Icons ─────────────────────────────────────────────────────────────
const IconSend = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const IconBot = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/>
    <line x1="12" y1="7" x2="12" y2="11"/><line x1="8" y1="15" x2="8" y2="17"/>
    <line x1="16" y1="15" x2="16" y2="17"/>
  </svg>
);
const IconClose = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconExternal = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
  </svg>
);

// ── Markdown-lite renderer ────────────────────────────────────────────
function renderText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Bold **text**
    const parts = line.split(/\*\*(.*?)\*\*/g);
    const rendered = parts.map((p, j) => j % 2 === 1 ? <strong key={j}>{p}</strong> : <span key={j}>{p}</span>);
    return <p key={i} className={`${i > 0 ? 'mt-1' : ''} leading-relaxed`}>{rendered}</p>;
  });
}

// ── Main Component ────────────────────────────────────────────────────
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{
    from: 'bot',
    text: '👋 Hello! I\'m the **GSU Virtual Assistant**.\n\nHow can I help you today? You can ask me about staff, admissions, programmes, events, and more.',
    ts: Date.now(),
  }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { from: 'user', text: text.trim(), ts: Date.now() };
    setMsgs(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const ans = resolve(text.trim());
      setTyping(false);
      setMsgs(prev => [...prev, { from: 'bot', text: ans.text, card: ans.card, link: ans.link, ts: Date.now() }]);
    }, 900 + Math.random() * 400);
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') send(input);
  };

  return (
    <>
      {/* ── Overlay ────────────────────────────────────────────────── */}
      {open && (
        <div 
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', 
            backdropFilter: 'blur(4px)', zIndex: 9997, 
            animation: 'chat-fade-in 0.3s ease-out'
          }}
        />
      )}

      {/* ── FAB Button ──────────────────────────────────────────────── */}
      <button
        id="gsu-chat-fab"
        onClick={() => setOpen(v => !v)}
        aria-label="Open GSU Virtual Assistant"
        style={{
          position: 'fixed', bottom: 28, right: 28, zIndex: 9998,
          width: 60, height: 60, borderRadius: '50%',
          background: `linear-gradient(135deg, ${G} 0%, #007a3d 100%)`,
          color: 'white', border: '3px solid rgba(255,255,255,0.25)',
          boxShadow: '0 8px 32px rgba(0,90,45,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
          visibility: open ? 'hidden' : 'visible',
          opacity: open ? 0 : 1,
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <IconBot />

        {/* Pulse ring */}
        {!open && (
          <span style={{
            position: 'absolute', inset: -4, borderRadius: '50%',
            border: `2px solid ${G}`, animation: 'chat-pulse 2s infinite',
            pointerEvents: 'none',
          }} />
        )}
      </button>

      {/* ── Chat Drawer ─────────────────────────────────────────────── */}
      <div
        id="gsu-chat-window"
        style={{
          position: 'fixed', top: 0, right: 0, zIndex: 9999,
          width: 'min(450px, 100%)',
          height: '100vh',
          background: '#ffffff',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.15)',
          display: 'flex', flexDirection: 'column',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Header */}
        <div style={{
          background: `linear-gradient(135deg, ${DARK} 0%, ${G} 100%)`,
          padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 16,
          flexShrink: 0, borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: '16px',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', border: '1.5px solid rgba(255,255,255,0.3)',
            flexShrink: 0,
          }}>
            <IconBot />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: 'white', fontWeight: 800, fontSize: 18, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
              GSU Assistant
            </div>
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block', boxShadow: '0 0 8px #4ade80' }} />
              Active Now
            </div>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close chat"
            className="hover:rotate-90 transition-transform duration-300"
            style={{ color: 'white', background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', padding: 8, borderRadius: '50%' }}>
            <IconClose />
          </button>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '24px 20px',
          display: 'flex', flexDirection: 'column', gap: 20,
          background: '#fafafa',
        }}>
          {msgs.map((m, i) => (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column',
              alignItems: m.from === 'user' ? 'flex-end' : 'flex-start',
            }}>
              {/* Bubble */}
              <div style={{
                maxWidth: '90%',
                background: m.from === 'user' ? `linear-gradient(135deg, ${G} 0%, #007a3d 100%)` : 'white',
                color: m.from === 'user' ? 'white' : '#1a1a1a',
                borderRadius: m.from === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                padding: '12px 18px',
                fontSize: 14,
                lineHeight: 1.6,
                boxShadow: m.from === 'user' ? '0 4px 12px rgba(0,90,45,0.2)' : '0 2px 8px rgba(0,0,0,0.05)',
                border: m.from === 'user' ? 'none' : '1px solid #f0f0f0',
              }}>
                {renderText(m.text)}
              </div>

              {/* Staff card */}
              {m.card && (
                <div style={{
                  maxWidth: '100%', marginTop: 12,
                  background: 'white', border: '1px solid #eef2f5',
                  borderRadius: 20, padding: '16px',
                  display: 'flex', gap: 16, alignItems: 'flex-start',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                }}>
                  <img src={m.card.img} alt={m.card.name}
                    style={{ width: 64, height: 64, borderRadius: '18px', objectFit: 'cover', flexShrink: 0, border: `2px solid #f0fdf4` }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 15, color: '#1a1a1a', lineHeight: 1.2 }}>{m.card.name}</div>
                    <div style={{ fontSize: 12, color: GOLD, fontWeight: 700, marginTop: 4, letterSpacing: '0.02em', textTransform: 'uppercase' }}>{m.card.role}</div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{m.card.dept}</div>
                    {m.card.email && (
                      <a href={`mailto:${m.card.email}`} style={{ fontSize: 12, color: G, marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none', fontWeight: 600 }}>
                        ✉ {m.card.email}
                      </a>
                    )}
                    <p style={{ fontSize: 12, color: '#475569', marginTop: 8, lineHeight: 1.6 }}>{m.card.bio}</p>
                  </div>
                </div>
              )}

              {/* Link */}
              {m.link && (
                <a href={m.link.url} onClick={() => setOpen(false)}
                  style={{
                    marginTop: 8,
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    fontSize: 13, fontWeight: 700, color: 'white',
                    background: GOLD, borderRadius: 12,
                    padding: '8px 16px', textDecoration: 'none',
                    boxShadow: `0 4px 12px ${GOLD}40`,
                    transition: 'transform 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  {m.link.label} <IconExternal />
                </a>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <div style={{
                background: 'white', borderRadius: '20px 20px 20px 4px',
                padding: '16px 20px', display: 'flex', gap: 6, alignItems: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)', border: '1px solid #f0f0f0',
              }}>
                {[0, 1, 2].map(d => (
                  <span key={d} style={{
                    width: 8, height: 8, borderRadius: '50%', background: G,
                    animation: `typing-dot 1.2s ${d * 0.2}s ease-in-out infinite`,
                    display: 'inline-block',
                    opacity: 0.4,
                  }} />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggestion chips */}
        <div style={{
          padding: '12px 20px 8px', display: 'flex', gap: 8, flexWrap: 'wrap',
          background: '#ffffff', flexShrink: 0,
        }}>
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => send(s)}
              style={{
                fontSize: 12, padding: '6px 14px', borderRadius: 12,
                border: `1.5px solid ${G}15`, background: `${G}05`,
                color: G, cursor: 'pointer', fontWeight: 600,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = G;
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = `${G}05`;
                e.currentTarget.style.color = G;
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{
          padding: '12px 20px 32px', flexShrink: 0,
          background: '#ffffff', display: 'flex', gap: 12, alignItems: 'center',
        }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input
              ref={inputRef}
              id="gsu-chat-input"
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask a question…"
              style={{
                width: '100%', border: '2px solid #f1f5f9', borderRadius: '16px',
                padding: '14px 16px', fontSize: 14, outline: 'none',
                fontFamily: 'inherit', background: '#f8fafc',
                transition: 'all 0.2s',
              }}
              onFocus={e => {
                e.target.style.borderColor = G;
                e.target.style.background = 'white';
                e.target.style.boxShadow = `0 0 0 4px ${G}10`;
              }}
              onBlur={e => {
                e.target.style.borderColor = '#f1f5f9';
                e.target.style.background = '#f8fafc';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
          <button
            id="gsu-chat-send"
            onClick={() => send(input)}
            disabled={!input.trim()}
            aria-label="Send message"
            style={{
              width: 52, height: 52, borderRadius: '16px', border: 'none',
              background: input.trim() ? `linear-gradient(135deg, ${G}, #007a3d)` : '#f1f5f9',
              color: input.trim() ? 'white' : '#cbd5e1', 
              cursor: input.trim() ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'all 0.2s',
              boxShadow: input.trim() ? `0 8px 20px ${G}30` : 'none',
            }}
            onMouseEnter={e => input.trim() && (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <IconSend />
          </button>
        </div>
      </div>

      {/* ── Keyframe styles ──────────────────────────────────────────── */}
      <style>{`
        @keyframes chat-pulse {
          0%   { transform: scale(1); opacity: 0.8; }
          70%  { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes typing-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes chat-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        #gsu-chat-window ::-webkit-scrollbar { width: 6px; }
        #gsu-chat-window ::-webkit-scrollbar-track { background: transparent; }
        #gsu-chat-window ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        #gsu-chat-window ::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </>
  );
}
