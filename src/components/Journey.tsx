import React from 'react';
import { educationList } from '../data/education';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export const Journey: React.FC = () => {
  return (
    <section id="journey" className="section-padding" aria-label="Education & Academic Journey">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div className="section-eyebrow">Academic Foundation</div>
          <h2 className="section-title">Education</h2>
          <p className="section-description">
            Formal computer applications training grounding my work in algorithms, database systems, and full-stack
            software engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div
          style={{
            position: 'relative',
            maxWidth: '860px',
            margin: '0 auto',
            paddingLeft: '32px',
          }}
        >
          {/* Vertical Track Line */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              bottom: '12px',
              left: '7px',
              width: '2px',
              backgroundColor: 'var(--border-subtle)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {educationList.map((item) => {
              const isCurrent = item.id === 'mca-vesit';

              return (
                <div
                  key={item.id}
                  style={{
                    position: 'relative',
                  }}
                >
                  {/* Timeline Dot */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '6px',
                      left: '-32px',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: isCurrent ? 'var(--accent-primary)' : 'var(--surface-secondary)',
                      border: `2px solid ${isCurrent ? 'var(--accent-primary)' : 'var(--border-light)'}`,
                      boxShadow: isCurrent ? '0 0 12px var(--accent-primary)' : 'none',
                    }}
                  />

                  {/* Card Body */}
                  <div
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: `1px solid ${isCurrent ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                      borderRadius: 'var(--radius-lg)',
                      padding: '28px',
                      transition: 'border-color var(--transition-normal)',
                    }}
                  >
                    {/* Period, Year & CGPA */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        marginBottom: '12px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8125rem',
                          color: isCurrent ? 'var(--accent-primary)' : 'var(--text-muted)',
                        }}
                      >
                        <Calendar size={14} />
                        <span>{item.period}</span>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                        {item.yearLabel && (
                          <span className="badge" style={{ fontSize: '0.6875rem' }}>
                            {item.yearLabel}
                          </span>
                        )}
                        {item.cgpa && (
                          <span className="badge badge-accent" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                            CGPA: {item.cgpa}
                          </span>
                        )}
                        {!item.cgpa && item.currentStatus && (
                          <span className="badge" style={{ fontSize: '0.6875rem' }}>
                            {item.currentStatus}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Degree & Institution */}
                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: 'var(--text-primary)',
                        marginBottom: '6px',
                      }}
                    >
                      {item.degree}
                    </h3>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '14px',
                      }}
                    >
                      <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.institution}</span>
                      <span>•</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                        <MapPin size={13} />
                        {item.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                        marginBottom: '16px',
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Highlights */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {item.highlights.map((highlight, hIdx) => (
                        <div
                          key={hIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '8px',
                            fontSize: '0.8125rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.5,
                          }}
                        >
                          <CheckCircle2
                            size={14}
                            style={{
                              color: 'var(--accent-primary)',
                              flexShrink: 0,
                              marginTop: '3px',
                            }}
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
