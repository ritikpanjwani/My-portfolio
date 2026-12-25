import React from 'react';
import { Award, BadgeCheck, Calendar, Sparkles } from 'lucide-react';
import { achievements, certifications } from '../data/credentials';

export const Credentials: React.FC = () => {
  return (
    <section
      id="credentials"
      className="section-padding"
      aria-label="Achievements and Certifications"
    >
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '44px' }}>
          <div className="section-eyebrow">Recognition &amp; Learning</div>
          <h2 className="section-title">Achievements &amp; Certifications</h2>
          <p className="section-description">
            Academic project recognition and verified technical certifications in Python and Machine Learning
            Foundations.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '24px',
          }}
          className="credentials-grid"
        >
          {/* Highlighted Achievement Column */}
          {achievements.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border-accent)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-50px',
                  right: '-50px',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(180, 255, 99, 0.08) 0%, rgba(9, 11, 10, 0) 70%)',
                  pointerEvents: 'none',
                }}
              />

              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    marginBottom: '16px',
                  }}
                >
                  <span className="badge badge-accent">
                    <Award size={12} />
                    <span>Project Exhibition Award</span>
                  </span>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Calendar size={13} style={{ color: 'var(--accent-primary)' }} />
                    {item.date}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: 'var(--text-primary)',
                    marginBottom: '6px',
                  }}
                >
                  {item.title}
                </h3>

                <div
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--accent-primary)',
                    fontWeight: 500,
                    marginBottom: '12px',
                  }}
                >
                  {item.event} · Awarded for {item.project}
                </div>

                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                  }}
                >
                  {item.description}
                </p>
              </div>

              <div
                style={{
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                }}
              >
                {item.institution}
              </div>
            </div>
          ))}

          {/* Certifications Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {certifications.map((cert) => (
              <div
                key={cert.id}
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  transition: 'border-color var(--transition-normal)',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-light)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)')}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BadgeCheck size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {cert.issuer}
                    </span>
                  </div>

                  {cert.badge && (
                    <span className="badge" style={{ fontSize: '0.6875rem', color: 'var(--accent-primary)' }}>
                      <Sparkles size={11} />
                      {cert.badge}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: 1.35,
                  }}
                >
                  {cert.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.8375rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .credentials-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
