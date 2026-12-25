import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Mic, ShieldCheck, ArrowRight, Database, Cpu } from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const PipelineStep: React.FC<{ label: string; accent?: boolean }> = ({ label, accent }) => (
  <span
    style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.6875rem',
      padding: '5px 9px',
      borderRadius: 'var(--radius-sm)',
      backgroundColor: accent ? 'var(--accent-muted)' : 'var(--surface-elevated)',
      border: `1px solid ${accent ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
      color: accent ? 'var(--accent-primary)' : 'var(--text-primary)',
      whiteSpace: 'nowrap',
    }}
  >
    {label}
  </span>
);

// Conceptual architecture preview for CoRoomies
const CoRoomiesPreview: React.FC = () => {
  const steps = [
    { label: 'React Frontend', accent: false },
    { label: 'FastAPI Backend', accent: false },
    { label: 'JWT / Security', accent: true },
    { label: 'Matching & Expense Logic', accent: true },
    { label: 'Supabase', accent: false },
  ];

  return (
    <div
      style={{
        width: '100%',
        minHeight: '230px',
        backgroundColor: '#0c0f0d',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '10px',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Database size={14} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>
            ARCHITECTURE OVERVIEW
          </span>
        </div>
        <span className="badge badge-accent" style={{ fontSize: '0.6875rem' }}>
          coroomies.pages.dev
        </span>
      </div>

      {/* Conceptual Flow */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
        {steps.map((step, idx) => (
          <React.Fragment key={step.label}>
            <PipelineStep label={step.label} accent={step.accent} />
            {idx < steps.length - 1 && (
              <ArrowRight size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Key Engineering Highlights */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '8px',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 10px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            ALGORITHM
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
            Gale-Shapley Matching
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 10px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            SECURITY
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-primary)', marginTop: '2px' }}>
            JWT Revocation + OTP
          </div>
        </div>
      </div>
    </div>
  );
};

// Conceptual architecture preview for S-VISION
const SVisionPreview: React.FC = () => {
  const steps = [
    { label: 'Voice / Vision Input', accent: false },
    { label: 'Gemini Live API & WebSockets', accent: true },
    { label: 'Agentic Tools', accent: false },
    { label: 'Safety Confirmation', accent: true },
    { label: 'Desktop Actions', accent: false },
  ];

  return (
    <div
      style={{
        width: '100%',
        minHeight: '230px',
        backgroundColor: '#0c0f0d',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
      }}
    >
      {/* Top HUD */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '10px',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Mic size={14} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>
            MULTIMODAL PIPELINE
          </span>
        </div>
        <span className="badge badge-accent" style={{ fontSize: '0.6875rem' }}>
          50 Passing Tests
        </span>
      </div>

      {/* Conceptual Flow */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
        {steps.map((step, idx) => (
          <React.Fragment key={step.label}>
            <PipelineStep label={step.label} accent={step.accent} />
            {idx < steps.length - 1 && (
              <ArrowRight size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Key Engineering Highlights */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '8px',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <ShieldCheck size={14} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              SAFEGUARDS
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              Human-in-the-Loop
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Cpu size={14} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              OFFLINE + MOBILE
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              Whisper / Ollama + TLS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article
      style={{
        backgroundColor: 'var(--surface-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(22px, 3vw, 32px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'border-color var(--transition-normal), transform var(--transition-normal)',
      }}
      className="project-card"
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      }}
    >
      <div>
        {/* Header Metadata */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--accent-primary)',
              }}
            >
              {project.number}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {project.duration}
            </span>
          </div>

          <span className="badge badge-accent">{project.status}</span>
        </div>

        {/* Visual Mockup Preview */}
        <div style={{ marginBottom: '22px' }}>
          {project.slug === 'co-roomies' ? <CoRoomiesPreview /> : <SVisionPreview />}
        </div>

        {/* Project Title & Subtitle */}
        <h3
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginBottom: '4px',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.9375rem',
            color: 'var(--accent-primary)',
            fontWeight: 500,
            marginBottom: '12px',
          }}
        >
          {project.subtitle}
        </p>

        {/* Project Summary */}
        <p
          style={{
            fontSize: '0.9rem',
            lineHeight: 1.65,
            color: 'var(--text-secondary)',
            marginBottom: '20px',
          }}
        >
          {project.summary}
        </p>

        {/* Verified Stack Chips */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            marginBottom: '24px',
          }}
        >
          {project.verifiedStack.map((tech) => (
            <span
              key={tech.name}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                padding: '4px 9px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--surface-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          paddingTop: '18px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <Link
            to={`/projects/${project.slug}`}
            className="btn btn-secondary"
            style={{
              fontSize: '0.8125rem',
              padding: '8px 14px',
            }}
            aria-label={`View case study for ${project.title}`}
          >
            <span>Case study</span>
            <ArrowUpRight size={14} style={{ color: 'var(--accent-primary)' }} />
          </Link>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                fontSize: '0.8125rem',
                padding: '8px 14px',
              }}
              aria-label={`Open live demo for ${project.title}`}
            >
              <span>Live Demo</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 10px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)',
            }}
            aria-label={`GitHub repository for ${project.title}`}
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
            <ArrowUpRight size={12} style={{ opacity: 0.6 }} />
          </a>
        )}
      </div>
    </article>
  );
};
