import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import { Code, Server, Database, Wrench, Binary, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  Languages: <Code size={16} />,
  'Core Computer Science': <Binary size={16} />,
  Frontend: <Sparkles size={16} />,
  Backend: <Server size={16} />,
  Databases: <Database size={16} />,
  'Tools & APIs': <Wrench size={16} />,
};

export const Skills: React.FC = () => {
  const [projectFilter, setProjectFilter] = useState<'All' | 'CoRoomies' | 'S-VISION'>('All');

  return (
    <section id="skills" className="section-padding" aria-label="Technical Skills">
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '20px',
            marginBottom: '40px',
          }}
          className="skills-header"
        >
          <div>
            <div className="section-eyebrow">Technical Skills</div>
            <h2 className="section-title">Stack &amp; Fundamentals</h2>
            <p className="section-description">
              Six core domains covering languages, CS fundamentals, full-stack web engineering, databases, and
              cloud/testing tooling—filterable by project usage.
            </p>
          </div>

          {/* Project Filter Pills */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '6px',
              padding: '4px',
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
            }}
            role="group"
            aria-label="Filter skills by project"
          >
            {(['All', 'CoRoomies', 'S-VISION'] as const).map((mode) => {
              const isActive = projectFilter === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setProjectFilter(mode)}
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
                  {mode === 'All' ? 'All Skills' : mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 6-Category Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '20px',
          }}
          className="skills-grid"
        >
          {skillCategories.map((cat) => {
            const visibleSkills =
              projectFilter === 'All'
                ? cat.skills
                : cat.skills.filter((s) => s.projects?.includes(projectFilter));

            if (visibleSkills.length === 0) return null;

            return (
              <div
                key={cat.title}
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  transition: 'border-color var(--transition-normal)',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)')}
              >
                {/* Category Header */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '6px',
                    }}
                  >
                    <span style={{ color: 'var(--accent-primary)' }}>
                      {categoryIcons[cat.title] || <Code size={16} />}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {cat.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.5,
                    }}
                  >
                    {cat.description}
                  </p>
                </div>

                {/* Compact Technology Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {visibleSkills.map((skill) => {
                    const hasProjects = skill.projects && skill.projects.length > 0;
                    return (
                      <div
                        key={skill.name}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '7px 12px',
                          backgroundColor: 'var(--bg-primary)',
                          border: `1px solid ${hasProjects ? 'var(--border-subtle)' : 'var(--border-subtle)'}`,
                          borderRadius: 'var(--radius-md)',
                          transition: 'border-color var(--transition-fast)',
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)')
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)')
                        }
                      >
                        <span style={{ fontSize: '0.8375rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                          {skill.name}
                        </span>

                        {hasProjects && (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.65rem',
                              color: 'var(--accent-primary)',
                              backgroundColor: 'var(--accent-muted)',
                              padding: '1px 6px',
                              borderRadius: 'var(--radius-sm)',
                            }}
                          >
                            {skill.projects!.join(' · ')}
                          </span>
                        )}
                      </div>
                    );
                  })}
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
        @media (min-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};
