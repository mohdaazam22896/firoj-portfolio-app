import { resume } from '../../data';
import TiltCard from '../ui/TiltCard';
import SectionTitle from '../ui/SectionTitle';
import StatBox from '../ui/StatBox';

export default function AboutSection() {
  return (
    <div className="section-grid section-enter">
      <TiltCard className="card card--full">
        <SectionTitle>Professional Summary</SectionTitle>
        <ul className="summary-list">
          {resume.summary.map((point, i) => (
            <li key={i} className="summary-item">
              <span className="summary-dot" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </TiltCard>

      <TiltCard className="card">
        <SectionTitle>Quick Stats</SectionTitle>
        <div className="stats-grid">
          <StatBox value="8+" label="Years Exp." icon="⚡" />
          <StatBox value="20+" label="Publications" icon="📄" />
          <StatBox value="166+" label="Citations" icon="🔬" />
          <StatBox value="4+" label="Fellowships" icon="🏆" />
        </div>
        <div className="about-languages">
          <SectionTitle>Languages</SectionTitle>
          <div className="lang-pills">
            {resume.languages.map((l, i) => (
              <span key={i} className="lang-pill">{l}</span>
            ))}
          </div>
        </div>
      </TiltCard>

      <TiltCard className="card">
        <SectionTitle>Honors & Awards</SectionTitle>
        <ul className="honor-list">
          {resume.honors.map((h, i) => (
            <li key={i} className="honor-item" style={{ animationDelay: `${i * 0.1 + 0.1}s` }}>
              <span className="honor-icon">🏅</span>
              <span className="honor-text">{h}</span>
            </li>
          ))}
        </ul>
      </TiltCard>
    </div>
  );
}
