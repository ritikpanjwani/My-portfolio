import React from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Layers } from 'lucide-react';

export const ProjectShowcase: React.FC = () => {
  return (
    <section id="work" className="section-padding" aria-label="Featured Projects">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '52px' }}>
          <div className="section-eyebrow">Featured Work</div>
          <h2 className="section-title">Selected Projects in Progress</h2>
          <p className="section-description">
            A look into active applications I am currently designing and building. Each case study documents real
            problems, architectural choices, verified codebases, and ongoing milestones.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
          }}
          className="projects-grid"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Honest Transparency Note */}
        <div
          style={{
            marginTop: '40px',
            padding: '16px 20px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface-elevated)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <Layers size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
            <strong style={{ color: 'var(--text-primary)' }}>Transparency first:</strong> Both projects are ongoing
            software builds. Features marked as implemented have verified working foundations, while upcoming phases
            are documented transparently in their respective case studies.
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};
