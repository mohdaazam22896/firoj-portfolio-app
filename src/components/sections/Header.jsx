import { resume } from '../../data';
import TypingEffect from '../ui/TypingEffect';
import ContactPill  from '../ui/ContactPill';

export default function Header() {
  return (
    <header className="header">
      <div className="avatar-wrap">
        <div className="avatar-orbit-ring avatar-orbit-ring--1" />
        <div className="avatar-orbit-ring avatar-orbit-ring--2" />
        <div className="avatar-orbit-ring avatar-orbit-ring--3" />
        <div className="avatar-core">
          <div className="header-avatar">
            <div className="avatar-initials">MF</div>
            <div className="avatar-shine" />
          </div>
        </div>
      </div>

      <div className="header-info">
        <h1 className="header-name header-name--3d">{resume.name}</h1>
        <p  className="header-title"><TypingEffect text={resume.title} /></p>
        <div className="header-contacts">
          <ContactPill icon="📍" text={resume.contact.location} />
          <ContactPill icon="📞" text={resume.contact.phone} />
          <ContactPill icon="✉️" text={resume.contact.email} href={`mailto:${resume.contact.email}`} />
        </div>
      </div>

      <div className="header-badge header-badge--3d">
        <span className="badge-dot" />
        Open to Opportunities
      </div>
    </header>
  );
}
