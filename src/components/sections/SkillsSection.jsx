import TiltCard from '../ui/TiltCard';
import SkillBar  from '../ui/SkillBar';
import { resume } from '../../data';

const categories = [
  { label: 'Geotechnical Software', color: '#8b5cf6', key: 'geotechnical' },
  { label: 'Structural Software',   color: '#06b6d4', key: 'structural'   },
  { label: 'Programming Languages', color: '#10b981', key: 'programming'  },
];

export default function SkillsSection() {
  return (
    <div className="skills-section section-enter">
      {categories.map((cat, ci) => (
        <TiltCard key={cat.label} className="skill-category">
          <div className="skill-cat-header">
            <h3 className="skill-cat-title" style={{ color: cat.color }}>{cat.label}</h3>
          </div>
          <div className="skill-bars">
            {resume.skills[cat.key].map((s, si) => (
              <SkillBar key={s.name} name={s.name} level={s.level}
                color={cat.color} index={ci * 6 + si} />
            ))}
          </div>
        </TiltCard>
      ))}
    </div>
  );
}
