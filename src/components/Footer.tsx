import React from 'react';
import { ArrowUp } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
        padding: '48px 0 36px 0',
      }}
      aria-label="Site Footer"
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            marginBottom: '32px',
          }}
        >
          {/* Brand & Positioning */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                fontSize: '1rem',
                letterSpacing: '0.12em',
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              RITIK PANJWANI
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              MCA Candidate @ VESIT Mumbai • Full-Stack Developer
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8125rem',
            }}
          >
            <a href="#about" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')} onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              About
            </a>
            <a href="#work" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')} onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              Work
            </a>
            <a href="#skills" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')} onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              Skills
            </a>
            <a href="#journey" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')} onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              Journey
            </a>
            <a href="#contact" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')} onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
              Contact
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              fontSize: '0.8125rem',
              fontFamily: 'var(--font-mono)',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)';
              (e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
            aria-label="Scroll back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={14} style={{ color: 'var(--accent-primary)' }} />
          </button>
        </div>

        {/* Bottom Line */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            paddingTop: '24px',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div>
            © {CURRENT_YEAR} Ritik Panjwani. Built with React, TypeScript & Three.js.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a
              href="https://github.com/ritikpanjwani"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
              aria-label="GitHub Profile"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://www.linkedin.com/in/ritik-panjwani-b539b5430/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
              aria-label="LinkedIn Profile"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
