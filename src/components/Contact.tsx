import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, Download, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const EMAIL = 'ritikpanjwani121@gmail.com';
const RESUME_URL = '/Ritik_Panjwani_Resume.pdf';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    });
  };

  return (
    <section id="contact" className="section-padding" aria-label="Contact and Collaboration">
      <div className="container">
        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(28px, 4vw, 48px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle accent corner glow */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              right: '-80px',
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(180, 255, 99, 0.08) 0%, rgba(9, 11, 10, 0) 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '40px',
              position: 'relative',
              zIndex: 2,
            }}
            className="contact-grid"
          >
            {/* Left Column */}
            <div>
              <div className="section-eyebrow">Get in touch</div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.2,
                  color: 'var(--text-primary)',
                  marginBottom: '16px',
                }}
              >
                Have an idea worth building?
              </h2>

              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  marginBottom: '28px',
                  maxWidth: '540px',
                }}
              >
                Open to software engineering internships, full-stack &amp; Python backend roles, and technical
                collaborations. Reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              {/* Location & Resume CTA */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  aria-label="Download Ritik Panjwani Resume PDF"
                >
                  <Download size={16} />
                  <span>Download Resume (PDF)</span>
                </a>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-subtle)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <MapPin size={14} style={{ color: 'var(--accent-primary)' }} />
                  <span>Mumbai, India</span>
                </div>
              </div>
            </div>

            {/* Right Column: Channels */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '14px',
              }}
            >
              {/* Email Card with Mailto & Copy */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '18px 22px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-accent)',
                  flexWrap: 'wrap',
                }}
              >
                <a
                  href={`mailto:${EMAIL}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    minWidth: 0,
                    flex: 1,
                  }}
                  aria-label={`Email Ritik Panjwani at ${EMAIL}`}
                >
                  <Mail size={20} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      Email Directly
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: 'var(--accent-primary)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {EMAIL}
                    </div>
                  </div>
                </a>

                <button
                  onClick={copyEmail}
                  style={{
                    padding: '7px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-secondary)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    color: copiedEmail ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexShrink: 0,
                  }}
                  aria-label="Copy email address to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} style={{ color: 'var(--accent-primary)' }} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/ritik-panjwani-b539b5430/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 22px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'border-color var(--transition-fast), transform var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
                aria-label="Direct message Ritik Panjwani on LinkedIn"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <LinkedinIcon size={20} style={{ color: 'var(--accent-primary)' }} />
                  <div>
                    <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      LinkedIn Profile
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      in/ritik-panjwani-b539b5430
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} style={{ color: 'var(--accent-primary)' }} />
              </a>

              {/* GitHub Card */}
              <a
                href="https://github.com/ritikpanjwani"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 22px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'border-color var(--transition-fast), transform var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
                aria-label="Visit Ritik Panjwani GitHub Profile"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <GithubIcon size={20} style={{ color: 'var(--text-primary)' }} />
                  <div>
                    <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      GitHub Repositories
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      github.com/ritikpanjwani
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} style={{ color: 'var(--text-muted)' }} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
};
