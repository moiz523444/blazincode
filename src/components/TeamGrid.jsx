import { team } from '../data/content';
import './TeamGrid.css';

// "Abdullah Ayub" → "AA", "M. Areeb Saeed" → "AS" (skips single-letter initials like "M.")
function initials(name) {
  const words = name.split(/\s+/).filter((w) => w.replace(/\W/g, '').length > 1);
  return ((words[0]?.[0] ?? '') + (words[words.length - 1]?.[0] ?? '')).toUpperCase();
}

export default function TeamGrid() {
  return (
    <ul className="team">
      {team.map((member, i) => (
        <li key={`${member.role}-${i}`} className="card member">
          <span className="member__blob" aria-hidden="true" />
          <div className="member__head">
            {member.photo ? (
              <img src={member.photo} alt={member.name} className="member__photo" loading="lazy" />
            ) : (
              <span className="member__photo member__photo--initials" aria-hidden="true">
                {initials(member.name)}
              </span>
            )}
            <div className="member__id">
              <h3 className="member__name">{member.name}</h3>
              <p className="member__role">{member.role}</p>
            </div>
          </div>
          <p className="body-sm member__bio">{member.bio}</p>
          <ul className="member__tags">
            {member.tags.map((tag) => (
              <li key={tag} className="pill">
                <span>{tag}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
