import React, { useState } from 'react';
import { Compass, Cpu, Layers, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

interface Pillar {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    id: 'curiosity',
    icon: <Compass size={20} />,
    title: 'Curiosity & Experimentation',
    subtitle: 'Questioning default patterns',
    description:
      'I learn best by building from scratch. Rather than just consuming tutorials, I experiment with architectural trade-offs, voice interaction pipelines, and 3D web interfaces to understand how things work under the hood.',
  },
  {
    id: 'practical',
    icon: <Cpu size={20} />,
    title: 'Practical Engineering',
    subtitle: 'Solving genuine problems',
    description:
      'Technology is only as useful as the problems it resolves. Whether designing CoRoomies to organize shared living or prototyping voice-driven desktop automation, my focus is always on usability and functional clarity.',
  },
  {
    id: 'learning',
    icon: <Layers size={20} />,
    title: 'Implementation-Driven Learning',
    subtitle: 'Bridging theory and execution',
    description:
      'My MCA studies at VESIT Mumbai ground me in operating systems, DBMS, and algorithms. I pair that academic foundation with hands-on full-stack development using FastAPI, React, and modern relational databases.',
  },
  {
    id: 'creative',
    icon: <Sparkles size={20} />,
    title: 'Creative Problem-Solving',
    subtitle: 'Design meets engineering',
    description:
      'Great software balances clean code with thoughtful presentation. I care about typography, responsive details, clear mental models, and performance just as much as relational schema design.',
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
          <h2 className="section-title">Rooted in fundamentals. Driven by curiosity.</h2>
          <p className="section-description">
            I'm an MCA student at VESIT Mumbai with a background in Computer Applications from G H Raisoni University.
            I focus on bridging backend systems, relational data structures, and interactive web experiences.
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
                Engineering Philosophy
              </div>

              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'var(--text-primary)',
                  marginBottom: '20px',
                }}
              >
                I believe the most effective way to learn software engineering is through deliberate, iterative
                building. When facing an unfamiliar problem, I break it down into first principles: data models, API
                contracts, user workflows, and state transitions.
              </p>

              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  marginBottom: '28px',
                }}
              >
                Currently pursuing my Master of Computer Applications, I am actively seeking full-stack software
                engineering opportunities, internships, and collaborative projects where I can contribute reliable
                code, learn from experienced teams, and build products that make a real difference.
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
                    Current Focus
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>
                    MCA @ VESIT Mumbai
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Core Stack
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--accent-primary)', marginTop: '4px' }}>
                    React • FastAPI • SQL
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
                  Core Pillars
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
