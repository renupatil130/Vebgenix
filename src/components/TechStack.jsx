import { Blocks, Cloud, CodeXml, Database, Layers, TabletSmartphone } from 'lucide-react';
import TextDecode from './TextDecode';
import './TechStack.css';

const tools = [
  [CodeXml, 'Web', ['React', 'Next.js', 'Vue.js', 'TypeScript']],
  [TabletSmartphone, 'Mobile', ['React Native', 'Flutter', 'Firebase']],
  [Layers, '3D & motion', ['Three.js', 'WebGL', 'GSAP', 'Motion']],
  [Blocks, 'APIs & services', ['Node.js', 'Python', 'Laravel', 'GraphQL', 'Stripe']],
  [Database, 'Data', ['PostgreSQL', 'MySQL', 'Redis', 'Supabase']],
  [Cloud, 'Deployment', ['AWS', 'Vercel', 'Docker', 'Linux']],
];

export default function TechStack() {
  return (
    <section id="stack" className="section-container stack-section">
      <div>
        <span className="label-text">Tech stack</span>
        <TextDecode text={'The tools\nbehind the app.'} />
        <p className="section-subheading">
          A storefront needs fast pages. A delivery app needs to work when the signal drops. We
          choose the tools around your users, existing systems and team.
        </p>
      </div>
      <dl>
        {tools.map(([Icon, area, names]) => (
          <div className="stack-row reveal" key={area}>
            <dt>
              <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
              {area}
            </dt>
            <dd>
              {names.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
