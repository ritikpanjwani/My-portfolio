import React, { Suspense } from 'react';
import { ArrowDown, ArrowUpRight, Code2, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

// Lazy-load the 3D scene so initial text and layout render instantly without blocking
const LazyHero3D = React.lazy(() =>
  import('./Hero3D').then((module) => ({ default: module.Hero3D }))
);

const Hero3DLoaderFallback: React.FC = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
    aria-hidden="true"
  >
    <div
      style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        border: '2px dashed var(--border-subtle)',
        borderTopColor: 'var(--accent-primary)',
        animation: 'spin 3s linear infinite',
      }}
    />
  </div>
);

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 'calc(var(--nav-height) + 20px)',
        paddingBottom: '40px',
        overflow: 'hidden',
      }}
      aria-label="Introduction & 3D Interactive Hero"
    >
      <div className="container" style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', alignItems: 'center' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '40px',
            alignItems: 'center',
            width: '100%',
          }}
          className="hero-grid"
        >
          {/* Left Column: Text & Editorial Content */}
          <div style={{ maxWidth: '640px' }}>
            {/* Eyebrow Label */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '24px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-primary)',
                  display: 'inline-block',
                  boxShadow: '0 0 10px var(--accent-primary)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8125rem',
                  letterSpacing: '0.05em',
                  color: 'var(--text-secondary)',
                }}
              >
                Ritik Panjwani • Full-Stack &amp; AI Systems Developer
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.08,
                color: 'var(--text-primary)',
                marginBottom: '24px',
              }}
            >
              Curious mind. <br />
              <span style={{ color: 'var(--text-primary)' }}>Creative builds.</span> <br />
              <span
                style={{
                  color: 'var(--accent-primary)',
                  textShadow: '0 0 30px rgba(180, 255, 99, 0.25)',
                }}
              >
                Real impact.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p
              style={{
                fontSize: 'clamp(1.02rem, 1.7vw, 1.15rem)',
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
                marginBottom: '36px',
                maxWidth: '560px',
              }}
            >
              MCA student at VESIT Mumbai with hands-on experience in full-stack development using Python, FastAPI,
              React, and PostgreSQL—building secure REST APIs and integrating AI-powered systems.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '36px',
              }}
            >
              <a href="#work" className="btn btn-primary" aria-label="Explore my work">
                <span>Explore my work</span>
                <ArrowDown size={16} />
              </a>
              <a
                href="/Ritik_Panjwani_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                aria-label="Download Ritik Panjwani Resume PDF"
              >
                <Download size={16} style={{ color: 'var(--accent-primary)' }} />
                <span>Resume PDF</span>
              </a>
              <a href="#about" className="btn btn-ghost" aria-label="Learn more about me">
                <span>About me</span>
              </a>
            </div>

            {/* Professional Links */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px',
                paddingTop: '20px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Connect
              </span>

              <a
                href="https://github.com/ritikpanjwani"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.875rem',
                }}
                aria-label="Ritik Panjwani GitHub Profile"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={13} style={{ opacity: 0.6 }} />
              </a>

              <a
                href="https://www.linkedin.com/in/ritik-panjwani-b539b5430/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.875rem',
                }}
                aria-label="Ritik Panjwani LinkedIn Profile"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} style={{ opacity: 0.6 }} />
              </a>

              <a
                href="mailto:ritikpanjwani121@gmail.com"
                className="btn-ghost"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.875rem',
                }}
                aria-label="Email Ritik Panjwani"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Sculpture Viewport */}
          <div
            className="hero-3d-wrapper"
            style={{
              position: 'relative',
              width: '100%',
              height: '480px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Subtle background circular ambient glow */}
            <div
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(180, 255, 99, 0.08) 0%, rgba(9, 11, 10, 0) 70%)',
                pointerEvents: 'none',
              }}
            />

            <Suspense fallback={<Hero3DLoaderFallback />}>
              <LazyHero3D />
            </Suspense>

            {/* Subtle tactile hint */}
            <div
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                padding: '4px 10px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(20, 24, 20, 0.7)',
                backdropFilter: 'blur(8px)',
                border: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Code2 size={12} style={{ color: 'var(--accent-primary)' }} />
              <span>Interactive 3D Geometry</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom context indicator */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingTop: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          fontSize: '0.8125rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--accent-primary)' }}>VESIT Mumbai</span>
          <span>•</span>
          <span>MCA 2nd Year (CGPA 9.28)</span>
          <span>•</span>
          <span>Mumbai, India</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>Scroll down</span>
          <ArrowDown size={14} style={{ color: 'var(--accent-primary)' }} />
        </div>
      </div>

      {/* Responsive layout styles */}
      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
            gap: 40px !important;
          }
          .hero-3d-wrapper {
            height: 560px !important;
          }
        }
        @media (max-width: 768px) {
          .hero-3d-wrapper {
            height: 340px !important;
          }
        }
      `}</style>
    </section>
  );
};
