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
    name: 'Dr. Abubakar Aliyu Bafeto',
    role: 'Registrar',
    dept: 'Registry',
    email: 'registrar@gsu.edu.ng',
    bio: 'Dr. Abubakar Aliyu Bafeto is the Registrar of Gombe State University, responsible for administrative leadership and student records.',
    profileUrl: '/administration',
    img: '/images/Dr. ABUBAKAR ALIYU BAFETO Registrar, Gombe State University.jpg',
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
  mahmoud: {
    name: 'Prof. Mahmoud Umar',
    role: 'Deputy VC (Admin)',
    dept: 'Administration',
    email: 'dvc-admin@gsu.edu.ng',
    bio: 'Prof. Mahmoud Umar is the Deputy Vice Chancellor for Administration, assisting the Vice Chancellor in steering the affairs of the university.',
    profileUrl: '/administration',
    img: '/images/Prof Mahmoud Umar.jpg',
  },
  hamza: {
    name: 'Prof. Hajja Gana Hamza',
    role: 'Dean, Faculty of Science',
    dept: 'Faculty of Science',
    email: 'dean.science@gsu.edu.ng',
    bio: 'Prof. Hajja Gana Hamza is the Dean of the Faculty of Science, dedicated to advancing scientific research and academic excellence.',
    profileUrl: '/administration',
    img: '/images/Prof. Hajja Gana Hamza, Dean Faculty of Science.jpg',
  },
  bursar: {
    name: 'Mr. Jephania Shehu Tula',
    role: 'Bursar',
    dept: 'Bursary Department',
    email: 'bursar@gsu.edu.ng',
    bio: 'Mr. Tula manages the university\'s finances, budgeting, and accounting departments.',
    profileUrl: '/administration',
    img: 'https://images.unsplash.com/photo-1507152832244-10d45c7eda57?w=120&q=80',
  },
  librarian: {
    name: 'Mal. Umar Muhammad Modibbo',
    role: 'University Librarian',
    dept: 'University Library',
    email: 'librarian@gsu.edu.ng',
    bio: 'Mal. Modibbo oversees the university library system, providing essential resources for research and learning.',
    profileUrl: '/administration',
    img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=120&q=80',
  },
};

// ── Knowledge base ────────────────────────────────────────────────────
type BotAnswer = { text: string; link?: { label: string; url: string }; card?: typeof STAFF[string] };

function resolve(input: string): BotAnswer {
  const q = input.toLowerCase().trim();

  // ── Staff lookup ──
  if (/abubakar|registrar|aliyu|bafeto/.test(q)) {
    return {
      text: `Here is the profile for **Dr. Abubakar Aliyu Bafeto**, the Registrar:`,
      card: STAFF.abubakar,
      link: { label: 'View Administration', url: '/administration' },
    };
  }
  if (/yauta|vice.?chancellor|vc\b|sani.?ahmad/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Sani Ahmad Yauta**, Vice Chancellor:`,
      card: STAFF.yauta,
      link: { label: 'View Administration', url: '/administration' },
    };
  }
  if (/mahmoud|umar|dvc.?admin|deputy.*admin/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Mahmoud Umar**, Deputy VC (Admin):`,
      card: STAFF.mahmoud,
      link: { label: 'View Administration', url: '/administration' },
    };
  }
  if (/hamza|hajja|dean.?science|faculty.?science/.test(q)) {
    return {
      text: `Here is the profile for **Prof. Hajja Gana Hamza**, Dean of the Faculty of Science:`,
      card: STAFF.hamza,
      link: { label: 'View Faculty of Science', url: '/faculties/science' },
    };
  }
  if (/tula|jephania|bursar|finance|money|pay/.test(q) && !/fee|tuition/.test(q)) {
    return {
      text: `Here is the profile for **Mr. Jephania Shehu Tula**, the University Bursar:`,
      card: STAFF.bursar,
      link: { label: 'View Administration', url: '/administration' },
    };
  }
  if (/modibbo|librarian|library|book|read/.test(q)) {
    return {
      text: `Here is the profile for **Mal. Umar Muhammad Modibbo**, the University Librarian:`,
      card: STAFF.librarian,
      link: { label: 'View Administration', url: '/administration' },
    };
  }

  // ── Admissions ──
  if (/admiss|apply|application|utme|cut.?off|requirement|entry/.test(q)) {
    return {
      text: `**Admissions 2026/2027 is now open!**\n\nTo apply:\n1. Visit the e-portal\n2. Generate a payment invoice\n3. Complete the online form\n\n**Requirements:**\n• UTME score meeting departmental cut-off\n• 5 O'Level credits (inc. English & Math)`,
      link: { label: 'Go to Admissions Section', url: '/#admissions' },
    };
  }

  // ── Academics ──
  if (/computer.?science|it\b|software/.test(q)) {
    return {
      text: `The **Department of Computer Science** is under the Faculty of Science. It offers high-quality training in AI, Software Engineering, and Data Science.`,
      link: { label: 'Explore Computer Science', url: '/departments/computer-science' },
    };
  }
  if (/programme|undergraduate|postgraduate|masters|phd|degree|course|depart/.test(q)) {
    return {
      text: `GSU offers over **60 academic programmes**. You can find detailed information about each faculty and department on our Academics page.`,
      link: { label: 'View Academics', url: '/academics' },
    };
  }

  // ── Faculties ──
  if (/faculty|facult|school|college/.test(q)) {
    return {
      text: `GSU has **12 Faculties & Institutes**, including:\n\n• **Faculty of Science** (Dean: Prof. Hajja Gana Hamza)\n• Faculty of Arts & Social Sciences\n• Faculty of Medicine & Health Sciences\n• Faculty of Law\n• Faculty of Education\n• Faculty of Environmental Sciences`,
      link: { label: 'Explore Faculties', url: '/academics' },
    };
  }

  // ── Fees / Tuition ──
  if (/fee|tuition|payment|pay|school.?fee/.test(q)) {
    return {
      text: `**Tuition & Fees:**\n\nFees vary by programme and level. You must log in to the **Student Portal** to generate your specific fee invoice for the 2026 session.`,
      link: { label: 'Student E-Portal', url: '#portals' },
    };
  }

  // ── Contact / Location ──
  if (/contact|phone|email|address|location|where|find|map/.test(q)) {
    return {
      text: `**Contact Details:**\n\n📍 **Main Campus:** Tudun Wada, Gombe State\n📞 **Support:** +234 803 000 0000\n📧 **Email:** info@gsu.edu.ng`,
      link: { label: 'Contact Us', url: '#contact' },
    };
  }

  // ── Greeting ──
  if (/^(hi|hello|hey|good\s|morning|evening|afternoon|salaam|greet)/.test(q)) {
    const hr = new Date().getHours();
    const greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    return {
      text: `👋 ${greet}! I'm the **GSU Virtual Assistant**.\n\nI can help you with staff profiles, admissions, programmes, and fees. What's on your mind?`,
    };
  }

  // ── Fallback ──
  return {
    text: `I'm not sure I understand that. Try asking about:\n\n• **Staff:** "Who is the Registrar?"\n• **Admissions:** "How do I apply?"\n• **Academics:** "List of faculties"\n• **Fees:** "Tuition information"`,
    link: { label: 'General Help', url: '/academics' },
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
  const [displayText, setDisplayText] = useState('');
  const fullText = 'AI Assistance';

  useEffect(() => {
    let i = 0;
    let isDeleting = false;
    const timer = setInterval(() => {
      setDisplayText(fullText.slice(0, i));
      if (!isDeleting) {
        i++;
        if (i > fullText.length) {
          isDeleting = true;
          setTimeout(() => {}, 2000); // Pause at end
        }
      } else {
        i--;
        if (i === 0) isDeleting = false;
      }
    }, 150);
    return () => clearInterval(timer);
  }, []);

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

      {/* ── Side Tab Button (Sketch-matched) ─────────────────────────── */}
      <button
        id="gsu-chat-fab"
        onClick={() => setOpen(v => !v)}
        aria-label="Open GSU Virtual Assistant"
        style={{
          position: 'fixed', top: '60%', right: 0, zIndex: 9998,
          transform: open ? 'translateX(100%)' : 'translateX(0)',
          height: 60,
          padding: '0 20px',
          borderRadius: '30px 0 0 30px',
          background: `linear-gradient(135deg, ${G} 0%, #007a3d 100%)`,
          color: 'white', border: '2px solid rgba(255,255,255,0.3)',
          boxShadow: '-4px 0 20px rgba(0,90,45,0.4)',
          display: 'flex', alignItems: 'center', gap: 12,
          cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          visibility: open ? 'hidden' : 'visible',
          opacity: open ? 0 : 1,
        }}
      >
        <div style={{ 
          width: 32, height: 32, borderRadius: '10px', background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <IconBot />
        </div>
        <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>
          {displayText}<span style={{ borderRight: '2px solid white', marginLeft: 2, animation: 'chat-cursor 0.8s infinite' }} />
        </div>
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
        @keyframes chat-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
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
