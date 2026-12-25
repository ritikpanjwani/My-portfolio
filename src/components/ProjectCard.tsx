import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Activity, Mic } from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

// Custom interactive CSS mockup for CoRoomies
const CoRoomiesPreview: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '260px',
        backgroundColor: '#0c0f0d',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top bar mockup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
            co-roomies.app / ledger
          </span>
        </div>
        <span className="badge badge-accent" style={{ fontSize: '0.6875rem' }}>
          FastAPI • PostgreSQL
        </span>
      </div>

      {/* Middle cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '14px 0' }}>
        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              High-Speed Fiber Internet
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>Split equally among 3 flatmates</div>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
            ₹1,499.00
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(27, 33, 27, 0.6)',
            border: '1px dashed var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={12} style={{ color: 'var(--accent-primary)' }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Rotational Chore: Common Lounge</span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
            Turn: Alex
          </span>
        </div>
      </div>

      {/* Bottom ledger summary */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-subtle)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
        }}
      >
        <span style={{ color: 'var(--text-muted)' }}>Settlement Balance:</span>
        <span style={{ color: 'var(--accent-primary)' }}>+₹499.66 Net Credit</span>
      </div>
    </div>
  );
};

// Custom interactive CSS mockup for Jarvis / S Vision
const JarvisPreview: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '260px',
        backgroundColor: '#0c0f0d',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top HUD */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Mic size={14} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-secondary)' }}>
            AUDIO STREAM ACTIVE
          </span>
        </div>
        <span className="badge" style={{ fontSize: '0.6875rem' }}>
          Python • STT / TTS
        </span>
      </div>

      {/* Center Waveform simulation */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '14px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', height: '40px' }}>
          {[16, 28, 44, 20, 36, 50, 30, 18, 40, 24, 12, 32, 48, 22].map((height, i) => (
            <div
              key={i}
              style={{
                width: '4px',
                height: `${height}px`,
                backgroundColor: i % 3 === 0 ? 'var(--accent-primary)' : 'var(--border-light)',
                borderRadius: '2px',
                opacity: 0.85,
              }}
            />
          ))}
        </div>

        <div
          style={{
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '10px 14px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
            TRANSCRIPTION DISPATCH
          </div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginTop: '4px' }}>
            "Open terminal and verify container status"
          </div>
        </div>
      </div>

      {/* Bottom Dispatch Confirmation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '10px',
          borderTop: '1px solid var(--border-subtle)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
        }}
      >
        <span style={{ color: 'var(--text-muted)' }}>Intent: OS.LAUNCH</span>
        <span style={{ color: 'var(--accent-primary)' }}>Dispatched • Status 200</span>
      </div>
    </div>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--surface-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '32px',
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
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {project.category}
            </span>
          </div>

          <span className="badge badge-accent">{project.status}</span>
        </div>

        {/* Visual Mockup Preview */}
        <div style={{ marginBottom: '24px' }}>
          {project.slug === 'co-roomies' ? <CoRoomiesPreview /> : <JarvisPreview />}
        </div>

        {/* Project Title & Tagline */}
        <h3
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginBottom: '8px',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.9375rem',
            color: 'var(--accent-primary)',
            fontWeight: 500,
            marginBottom: '14px',
          }}
        >
          {project.tagline}
        </p>

        {/* Project Summary */}
        <p
          style={{
            fontSize: '0.875rem',
            lineHeight: 1.65,
            color: 'var(--text-secondary)',
            marginBottom: '24px',
          }}
        >
          {project.summary}
        </p>

        {/* Verified Stack Chips */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '28px',
          }}
        >
          {project.verifiedStack.map((tech) => (
            <span
              key={tech.name}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                padding: '4px 10px',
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
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '20px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <Link
          to={`/projects/${project.slug}`}
          className="btn btn-secondary"
          style={{
            fontSize: '0.8125rem',
            padding: '8px 16px',
          }}
          aria-label={`View deep-dive case study for ${project.title}`}
        >
          <span>View case study</span>
          <ArrowUpRight size={14} style={{ color: 'var(--accent-primary)' }} />
        </Link>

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
              fontSize: '0.8125rem',
              color: 'var(--text-muted)',
            }}
            aria-label={`GitHub profile for ${project.title}`}
          >
            <GithubIcon size={15} />
            <span>GitHub Profile</span>
          </a>
        )}
      </div>
    </div>
  );
};
