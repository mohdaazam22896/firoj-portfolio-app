import { useState, useEffect } from 'react';

export default function EduScoreBar({ gpa, percent, index }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(percent), index * 120 + 350);
    return () => clearTimeout(t);
  }, [percent, index]);
  return (
    <div className="edu-score">
      <div className="edu-score-label">
        <span className="edu-score-text">GPA</span>
        <span className="edu-score-pct">{gpa}</span>
      </div>
      <div className="edu-score-track">
        <div className="edu-score-fill" style={{ width: `${w}%` }} />
      </div>
    </div>
  );
}
