import { services } from '../services';

const skills = [...services.map(({ title }) => title), 'Custom software', '24/7 support'];

export default function Stats() {
  return (
    <div className="studio-strip" aria-hidden="true">
      {[0, 1].map((copy) => (
        <div key={copy}>
          {skills.map((skill) => (
            <span key={skill}>
              <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" />
              </svg>
              {skill}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
