import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { GithubIcon } from '../components/Icons';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
  Layers,
  Cpu,
  Users,
  Target,
  Image as ImageIcon,
  Calendar,
} from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${project.title} — ${project.subtitle} | Ritik Panjwani`;
    } else {
      document.title = 'Project Not Found | Ritik Panjwani';
    }
  }, [slug, project]);

  if (!project) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main
          className="container"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '120px 24px',
          }}
        >
          <div className="section-eyebrow">404</div>
          <h1 className="section-title">Case study not found</h1>
          <p className="section-description" style={{ marginBottom: '32px' }}>
            The requested project case study could not be located.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>Return to Portfolio</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1, paddingTop: 'calc(var(--nav-height) + 30px)', paddingBottom: '80px' }}>
        <div className="container">
          {/* Back Navigation Breadcrumb */}
          <div style={{ marginBottom: '28px' }}>
            <Link
              to="/#work"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8125rem',
                color: 'var(--text-muted)',
                transition: 'color var(--transition-fast)',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
            >
              <ArrowLeft size={14} />
              <span>Back to Featured Work</span>
            </Link>
          </div>

          {/* Project Header Banner */}
          <div
            style={{
              backgroundColor: 'var(--surface-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(28px, 4vw, 44px)',
              marginBottom: '40px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-60px',
                right: '-60px',
                width: '240px',
                height: '240px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(180, 255, 99, 0.08) 0%, rgba(9, 11, 10, 0) 70%)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                  }}
                >
                  PROJECT {project.number}
                </span>
                <span style={{ color: 'var(--border-light)' }}>•</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {project.category}
                </span>
                <span style={{ color: 'var(--border-light)' }}>•</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Calendar size={12} style={{ color: 'var(--accent-primary)' }} />
                  {project.duration}
                </span>
              </div>

              <span className="badge badge-accent">{project.status}</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: 'var(--text-primary)',
                marginBottom: '8px',
              }}
            >
              {project.title}
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
                color: 'var(--accent-primary)',
                fontWeight: 500,
                marginBottom: '18px',
              }}
            >
              {project.subtitle}
            </p>

            <p
              style={{
                fontSize: '1.0625rem',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                maxWidth: '800px',
                marginBottom: '28px',
              }}
            >
              {project.summary}
            </p>

            {/* Quick Links in Header */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ fontSize: '0.875rem' }}
                >
                  <span>Open Live Demo</span>
                  <ExternalLink size={15} />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.875rem' }}
                >
                  <GithubIcon size={16} />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={14} style={{ opacity: 0.6 }} />
                </a>
              )}
            </div>
          </div>

          {/* Core Content Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '36px',
            }}
            className="detail-grid"
          >
            {/* Left Main Column: Narrative & Technical Depth */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
              {/* Problem & Intended Users Section */}
              <section
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Target size={18} style={{ color: 'var(--accent-primary)' }} />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Problem Statement &amp; Target Users
                  </h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
                      The Problem
                    </h3>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {project.problem}
                    </p>
                  </div>

                  <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <Users size={16} style={{ color: 'var(--accent-primary)' }} />
                      <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        Intended Users
                      </h3>
                    </div>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {project.intendedUsers}
                    </p>
                  </div>
                </div>
              </section>

              {/* Engineering Approach & Architectural Breakdown */}
              <section
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Cpu size={18} style={{ color: 'var(--accent-primary)' }} />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Engineering Approach &amp; Architecture
                  </h2>
                </div>

                <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>
                  {project.engineeringApproach}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {project.architectureDetails.map((layer, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '16px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8125rem',
                          color: 'var(--accent-primary)',
                          fontWeight: 600,
                          marginBottom: '6px',
                        }}
                      >
                        Layer 0{idx + 1} — {layer.layer}
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        {layer.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Implemented Features */}
              <section
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--accent-primary)' }} />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Key Features &amp; Engineering Contributions
                  </h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {project.implementedFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '12px 16px',
                        backgroundColor: 'rgba(20, 24, 20, 0.6)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }}
                      />
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Challenges & Lessons Learned */}
              <section
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <Lightbulb size={18} style={{ color: 'var(--accent-primary)' }} />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Engineering Challenges &amp; Lessons Learned
                  </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                  <div>
                    <h3 style={{ fontSize: '0.875rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', marginBottom: '12px' }}>
                      // Core Challenges
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {project.engineeringChallenges.map((ch, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '12px 14px',
                            backgroundColor: 'var(--bg-primary)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.8125rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.5,
                          }}
                        >
                          {ch}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '0.875rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)', marginBottom: '12px' }}>
                      // Lessons Learned
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {project.lessonsLearned.map((ll, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '12px 14px',
                            backgroundColor: 'var(--bg-primary)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.8125rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.5,
                          }}
                        >
                          {ll}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Screenshots Section (Easy to populate via project.screenshots) */}
              <section
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <ImageIcon size={18} style={{ color: 'var(--accent-primary)' }} />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Application Screenshots
                  </h2>
                </div>

                {project.screenshots && project.screenshots.length > 0 ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '16px',
                    }}
                  >
                    {project.screenshots.map((shot) => (
                      <figure
                        key={shot.src}
                        style={{
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-md)',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          loading="lazy"
                          style={{ width: '100%', display: 'block', objectFit: 'cover' }}
                        />
                        <figcaption
                          style={{
                            padding: '10px 14px',
                            fontSize: '0.8125rem',
                            color: 'var(--text-secondary)',
                            borderTop: '1px solid var(--border-subtle)',
                          }}
                        >
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: '24px',
                      backgroundColor: 'var(--bg-primary)',
                      border: '1px dashed var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--accent-primary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                      }}
                    >
                      Screenshots Ready Slot
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {project.screenshotsNote ||
                        'Add verified application screenshots in src/data/projects.ts to display them here.'}
                    </p>
                  </div>
                )}
              </section>
            </div>

            {/* Right Sidebar: Verified Stack & Project Navigation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Stack Card */}
              <div
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Layers size={16} style={{ color: 'var(--accent-primary)' }} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Technology Stack
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {project.verifiedStack.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        padding: '10px 14px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {item.name}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                        {item.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Between Projects */}
              <div
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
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
                  Explore Other Case Studies
                </span>

                {prevProject && (
                  <Link
                    to={`/projects/${prevProject.slug}`}
                    className="btn btn-secondary"
                    style={{ width: '100%', justifyContent: 'space-between' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ArrowLeft size={14} />
                      <span>{prevProject.title}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--accent-primary)' }}>
                      {prevProject.number}
                    </span>
                  </Link>
                )}

                {nextProject && (
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="btn btn-secondary"
                    style={{ width: '100%', justifyContent: 'space-between' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>{nextProject.title}</span>
                      <ArrowRight size={14} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--accent-primary)' }}>
                      {nextProject.number}
                    </span>
                  </Link>
                )}

                <Link
                  to="/#work"
                  className="btn btn-ghost"
                  style={{ width: '100%', textAlign: 'center', fontSize: '0.8125rem' }}
                >
                  Back to All Featured Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <style>{`
        @media (min-width: 992px) {
          .detail-grid {
            grid-template-columns: 1.8fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
