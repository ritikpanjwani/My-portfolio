import React, { useState } from 'react';
import { ShieldCheck, Cpu, Layers, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

interface Pillar {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    id: 'fullstack',
    icon: <Layers size={20} />,
    title: 'Full-Stack Architecture',
    subtitle: 'Python, FastAPI, React & PostgreSQL',
    description:
      'I build end-to-end web applications with decoupled React interfaces, asynchronous FastAPI REST services, and normalized PostgreSQL schemas deployed on Supabase.',
  },
  {
    id: 'ai-systems',
    icon: <Cpu size={20} />,
    title: 'Multimodal AI & Agents',
    subtitle: 'Gemini Live API, WebSockets & Vision',
    description:
      'In S-VISION, I integrated bidirectional WebSocket audio streaming, agentic function-calling, Playwright browser automation, OpenCV/MediaPipe vision, and offline Whisper + Ollama fallbacks.',
  },
  {
    id: 'security',
    icon: <ShieldCheck size={20} />,
    title: 'Security & Reliability',
    subtitle: 'JWT revocation, safeguards & testing',
    description:
      'I prioritize defensive engineering: JWT token-version revocation, OTP email verification, rate limiting, CORS allowlists, human-in-the-loop voice confirmations, and automated pytest suites.',
  },
  {
    id: 'algorithms',
    icon: <Sparkles size={20} />,
    title: 'Algorithmic Problem-Solving',
    subtitle: 'Theory applied to real products',
    description:
      'From implementing the Gale-Shapley stable matching algorithm in CoRoomies to computing pairwise debt settlements, I enjoy turning core CS concepts into practical product features.',
  },
];

export const About: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string>(pillars[0].id);

  const selected = pillars.find((p) => p.id === activePillar) || pillars[0];

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }} aria-label="About Ritik Panjwani">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '56px' }}>
          <div className="section-eyebrow">About Me</div>
          <h2 className="section-title">Engineering practical systems with clarity.</h2>
          <p className="section-description">
            MCA student at VESIT Mumbai (2nd Year, CGPA 9.28) with hands-on experience in full-stack web engineering
            and AI-powered desktop systems.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '32px',
          }}
          className="about-grid"
        >
          {/* Left Column: Story & Positioning */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <div
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  color: 'var(--accent-primary)',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                Profile &amp; Focus
              </div>

              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'var(--text-primary)',
                  marginBottom: '20px',
                }}
              >
                I work across the full stack using Python, FastAPI, React, and PostgreSQL—designing clean REST APIs,
                implementing secure authentication flows, and integrating real-time AI capabilities into user-facing
                products.
              </p>

              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  marginBottom: '28px',
                }}
              >
                Whether shipping a live-beta hostel management platform with Gale-Shapley roommate matching or
                engineering a multimodal accessibility assistant that earned Runner-Up at VESIT&apos;s Prakalp
                Pradarshanam 2026, I focus on reliability, security, and measurable real-world utility.
              </p>

              {/* Quick stats / facts verified */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '16px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Education
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>
                    MCA @ VESIT (9.28 CGPA)
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Core Stack
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--accent-primary)', marginTop: '4px' }}>
                    Python • FastAPI • React
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Location
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>
                    Mumbai, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Pillars */}
          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '20px',
                }}
              >
                <Terminal size={18} style={{ color: 'var(--accent-primary)' }} />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                  }}
                >
                  Engineering Strengths
                </span>
              </div>

              {/* Pillar Selector Buttons */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  marginBottom: '24px',
                }}
              >
                {pillars.map((pillar) => {
                  const isActive = pillar.id === activePillar;
                  return (
                    <button
                      key={pillar.id}
                      onClick={() => setActivePillar(pillar.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: isActive ? 'var(--surface-secondary)' : 'transparent',
                        border: `1px solid ${isActive ? 'var(--border-accent)' : 'transparent'}`,
                        color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                        textAlign: 'left',
                        transition: 'all var(--transition-fast)',
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(27, 33, 27, 0.5)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                          {pillar.icon}
                        </span>
                        <div>
                          <div style={{ fontSize: '0.9375rem', fontWeight: 600 }}>{pillar.title}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pillar.subtitle}</div>
                        </div>
                      </div>

                      {isActive && <CheckCircle2 size={16} style={{ color: 'var(--accent-primary)' }} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Pillar Card Detail */}
            <div
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                marginTop: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '8px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--accent-primary)',
                  }}
                >
                  // {selected.title}
                </span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {selected.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
        }
      `}</style>
    </section>
  );
};
