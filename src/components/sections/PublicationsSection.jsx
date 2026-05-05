import { useState } from 'react';
import { resume } from '../../data';
import TiltCard from '../ui/TiltCard';
import SectionTitle from '../ui/SectionTitle';

const TABS = [
  { id: 'journals',     label: 'Journals',     icon: '📰', count: resume.publications.journals.length },
  { id: 'bookChapters', label: 'Book Chapters', icon: '📚', count: resume.publications.bookChapters.length },
  { id: 'conferences',  label: 'Conferences',  icon: '🎤', count: resume.publications.conferences.length },
  { id: 'underReview',  label: 'Under Review', icon: '🔍', count: resume.publications.underReview.length },
];

export default function PublicationsSection() {
  const [activeTab, setActiveTab] = useState('journals');
  const pubs = resume.publications[activeTab];

  return (
    <div className="pub-section section-enter">
      <TiltCard className="card card--full">
        <SectionTitle>Publications</SectionTitle>
        <div className="pub-tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`pub-tab ${activeTab === t.id ? 'pub-tab--active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              <span>{t.icon}</span>
              <span>{t.label}</span>
              <span className="pub-tab-count">{t.count}</span>
            </button>
          ))}
        </div>
        <ol className="pub-list">
          {pubs.map((p, i) => (
            <li key={i} className="pub-item">
              <span className="pub-num">{i + 1}</span>
              <div className="pub-body">
                <p className="pub-title">{p.title}</p>
                <p className="pub-meta">
                  <span className="pub-authors">{p.authors} ({p.year}).</span>
                  {' '}
                  <span className="pub-journal">{p.journal || p.publisher || p.venue}</span>
                  {p.doi && <span className="pub-doi"> · {p.doi}</span>}
                  {p.note && <span className="pub-note"> · {p.note}</span>}
                  {p.status && <span className="pub-status"> · {p.status}</span>}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </TiltCard>
    </div>
  );
}
