import { useState } from 'react';
import { resume } from '../../data';
import TiltCard from '../ui/TiltCard';
import SectionTitle from '../ui/SectionTitle';

export default function ProjectsSection() {
  const [open, setOpen] = useState(null);
  return (
    <div className="proj-section section-enter">
      <SectionTitle>Selected Projects</SectionTitle>
      <div className="proj-grid">
        {resume.projects.map((proj, i) => (
          <TiltCard key={i} className="proj-card">
            <button className="proj-header" onClick={() => setOpen(open === i ? null : i)}>
              <div className="proj-title-wrap">
                <span className="proj-icon">🏗️</span>
                <div>
                  <h3 className="proj-name">{proj.name}</h3>
                  <p className="proj-location">📍 {proj.location}</p>
                </div>
              </div>
              <span className={`project-chevron ${open === i ? 'project-chevron--open' : ''}`}>›</span>
            </button>
            {open === i && (
              <div className="proj-body">
                <p className="project-desc">{proj.description}</p>
                <div className="tech-stack">
                  {proj.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
            )}
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
