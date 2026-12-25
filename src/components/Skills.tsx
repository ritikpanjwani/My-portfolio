import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import { Code, Server, Database, Wrench, Binary, Bot, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'Programming Languages': <Code size={16} />,
  'Frontend Engineering': <Sparkles size={16} />,
  'Backend & APIs': <Server size={16} />,
  'Databases & Storage': <Database size={16} />,
  'Developer Tools & Platforms': <Wrench size={16} />,
  'Computer Science Fundamentals': <Binary size={16} />,
  'AI & Emerging Tech': <Bot size={16} />,
};

export const Skills: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Core / Applied' | 'Learning / Exploring'>('All');

  return (
    <section id="skills" className="section-padding" aria-label="Technical Skills Matrix">
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '24px',
            marginBottom: '44px',
          }}
          className="skills-header"
        >
          <div>
            <div className="section-eyebrow">Technical Competencies</div>
            <h2 className="section-title">Skills & Tooling</h2>
            <p className="section-description">
              Organized by domain, distinguishing verified technologies applied in active projects from emerging
              areas currently being explored. No arbitrary percentage bars—just transparent engineering competencies.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px',
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
            }}
          >
            {(['All', 'Core / Applied', 'Learning / Exploring'] as const).map((mode) => {
              const isActive = filter === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setFilter(mode)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    backgroundColor: isActive ? 'var(--surface-secondary)' : 'transparent',
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    border: `1px solid ${isActive ? 'var(--border-accent)' : 'transparent'}`,
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories Matrix */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {skillCategories.map((cat) => {
            const filteredSkills = cat.skills.filter((s) => (filter === 'All' ? true : s.type === filter));

            if (filteredSkills.length === 0) return null;

            return (
              <div
                key={cat.title}
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'border-color var(--transition-normal)',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)')}
              >
                <div>
                  {/* Category Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '8px',
                    }}
                  >
                    <span style={{ color: 'var(--accent-primary)' }}>{categoryIcons[cat.title] || <Code size={16} />}</span>
                    <h3 style={{ fontSize: '1.0625rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {cat.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--text-muted)',
                      marginBottom: '20px',
                      lineHeight: 1.5,
                    }}
                  >
                    {cat.description}
                  </p>

                  {/* Skills List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {filteredSkills.map((skill) => {
                      const isApplied = skill.type === 'Core / Applied';
                      return (
                        <div
                          key={skill.name}
                          style={{
                            padding: '10px 14px',
                            backgroundColor: 'var(--bg-primary)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            transition: 'border-color var(--transition-fast)',
                          }}
                          onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)')
                          }
                          onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)')
                          }
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                              {skill.name}
                            </span>
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.6875rem',
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: isApplied ? 'var(--accent-muted)' : 'var(--surface-secondary)',
                                color: isApplied ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                border: `1px solid ${isApplied ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                              }}
                            >
                              {isApplied ? 'Applied' : 'Exploring'}
                            </span>
                          </div>

                          {skill.note && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                              {skill.note}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .skills-header {
            flex-direction: row !important;
            align-items: flex-end !important;
          }
        }
      `}</style>
    </section>
  );
};
