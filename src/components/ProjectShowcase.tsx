import React from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export const ProjectShowcase: React.FC = () => {
  return (
    <section id="work" className="section-padding" aria-label="Featured Projects">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div className="section-eyebrow">Featured Work</div>
          <h2 className="section-title">Selected Engineering Builds</h2>
          <p className="section-description">
            Production-oriented full-stack and multimodal AI systems built with Python, FastAPI, React, PostgreSQL, and
            Gemini Live—complete with architecture breakdowns, security controls, and test coverage.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
          }}
          className="projects-grid"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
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
