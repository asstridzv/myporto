import { ArrowUpRight } from 'lucide-react';
import yudisium from '@/assets/astrid/yudisium.webp';
import { posts, postUrl } from './portfolio';
import { FlowerSprig } from './SectionFlowers';

const education = [
  { years: '2023–2026', school: 'Bumigora University', note: 'Pharmacy · Faculty of Health' },
  { years: '2021–2023', school: 'SMAN 5 Mataram', note: 'Accelerated program' },
  { years: '2018–2021', school: 'SMPN 1 Mataram' },
  { years: '2012–2018', school: 'SDN 2 Cakranegara' },
];

export function EducationSection() {
  return (
    <section id="how-it-works" className="wrap education" aria-labelledby="education-heading">
      <div>
        <p className="hand">Education</p>
        <h2 id="education-heading">My school <em>years.</em></h2>
        <ol>
          {education.map(({ years, school, note }) => (
            <li key={school}>
              <span>{years}</span>
              <div><h3>{school}</h3>{note && <p>{note}</p>}</div>
            </li>
          ))}
        </ol>
        <p className="community">
          In 2026, I became a <a className="text-link" href="https://www.instagram.com/asstridzv/reel/DfWMSC0z4t6/" target="_blank" rel="noopener noreferrer">Teman Farmasi Brand Ambassador <ArrowUpRight size={16} /></a>.
        </p>
      </div>
      <div className="ceremony">
        <a href={postUrl(posts.yudisium)} target="_blank" rel="noopener noreferrer">
          <img src={yudisium} loading="lazy" alt="Astrid holding her folder at the Faculty of Health yudisium ceremony" width="920" height="1155" />
          <span className="hand">Yudisium, 26 Sept 2026</span>
        </a>
        <FlowerSprig />
      </div>
    </section>
  );
}
