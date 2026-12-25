import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Contact: React.FC = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2400);
  };

  return (
    <section id="contact" className="section-padding" aria-label="Contact and Collaboration">
      <div className="container">
        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '48px 36px',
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
                  marginBottom: '32px',
                  maxWidth: '540px',
                }}
              >
                I'm always interested in thoughtful projects, creative collaborations, internships, and opportunities
                to build something useful. Let's start a conversation.
              </p>

              {/* Verified Primary Channel Note */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  maxWidth: '520px',
                }}
              >
                <MessageSquare size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  Fastest response channel: Reach out directly via{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>LinkedIn messaging</strong> or review active code on{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>GitHub</strong>.
                </span>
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

              {/* Transparent Email Placeholder Card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 22px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px dashed var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <Mail size={20} style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      Email Inquiries
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                      [ADD_PROFESSIONAL_EMAIL] • Reach via LinkedIn
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => copyToClipboard('https://www.linkedin.com/in/ritik-panjwani-b539b5430/', 'linkedin')}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--surface-secondary)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    color: copiedType === 'linkedin' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  aria-label="Copy LinkedIn Profile link to clipboard"
                >
                  {copiedType === 'linkedin' ? (
                    <>
                      <Check size={12} style={{ color: 'var(--accent-primary)' }} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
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
