import { ArrowUpRight, ChevronDown } from 'lucide-react';
import certificate from '@/assets/astrid/corisindo.webp';
import { PrizeFlower } from './SectionFlowers';

const post = 'https://www.linkedin.com/posts/astridekaningsih_';
const award = `${post}ai-bigdata-innovation-activity-7375803851536420864-wU5-`;

const experiences = [
  {
    year: '2026',
    title: 'Google Student Ambassador',
    detail: 'I earned Rising Star and Gemini Achiever recognition while creating weekly content about Gemini.',
    link: 'teamgoogle-goolestudentambassador-gsa2026-activity-7489510198148182016-BIij',
  },
  {
    year: '2026',
    title: 'Novo Club by ParagonCorp',
    detail: 'I joined Batch 4 to work with students from other disciplines and develop my leadership skills.',
    link: 'novoclubbatch4-imreadytobefutureleaders-activity-7428403129915924480-_aL0',
  },
  {
    year: '2025',
    title: 'Master of ceremonies',
    detail: 'I hosted the International Seminar on the Digitalization of Pharmaceutical Care for World Pharmacists Day, with Rob Linde from PUM Netherlands.',
    link: 'internationalseminar-pharmaceuticalcare-activity-7377700068411301888-UW4y',
  },
  {
    year: '2025',
    title: 'Jawara Basketball Community',
    detail: 'As part of the medical team, I checked on players before and after training and shared guidance on injury prevention and recovery.',
    link: 'sportsmedicine-basketballlife-athletecare-activity-7365740996271255553-9OZC',
  },
  {
    year: '2025',
    title: 'Bumigora University Student Ambassador',
    detail: 'I visited SMAN 3 Mataram to introduce students to our degree programs, campus facilities and opportunities at the university.',
    link: 'studentambassador-universitasbumigora-activity-7299064444540616704-TJ1B',
  },
];

const participation = [
  { year: '2025', title: 'National Essay Competition · Radio Suska FM', link: 'grateful-academicachievement-essaycompetition-activity-7407370618196680704-N5Qt' },
  { year: '2025', title: 'Communication Science Arts Week Essay Competition · University of Mataram', link: 'lombaessay-universitasmataram-ikomunram-activity-7401601437429846016-htn5' },
  { year: '2023', title: 'National Pharmaceutical Seminar Event · University of Mataram', link: 'pharmaceuticalseminar2023-skincareinnovation-activity-7299061152058105856-CaqW' },
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="wrap achievements" aria-labelledby="achievements-title">
      <header>
        <PrizeFlower />
        <p className="hand">Highlights</p>
        <h2 id="achievements-title">Awards &amp; <em>experience.</em></h2>
      </header>
      <div className="achievement-spread">
        <div className="writing-award">
          <a href={award} target="_blank" rel="noopener noreferrer" className="award-paper">
            <img src={certificate} width="800" height="350" loading="lazy" alt="CORISINDO Competition 2025 certificate excerpt naming Astrid Ekaningsih as the first-place winner in short story writing" />
          </a>
          <p className="award-date">CORISINDO 2025 · 12 September 2025</p>
          <h3>First place in short story writing</h3>
          <p>I won first place with a story about how artificial intelligence and big data shape the decisions we make.</p>
          <a className="text-link" href={award} target="_blank" rel="noopener noreferrer">View certificate on LinkedIn <ArrowUpRight size={16} /></a>
        </div>
        <ul className="experience-list" aria-label="Experience and community roles">
          {experiences.map(({ year, title, detail, link }) => (
            <li key={link}>
              <a href={post + link} target="_blank" rel="noopener noreferrer">
                <span>{year}</span>
                <div><h3>{title}</h3><p>{detail}</p></div>
                <ArrowUpRight size={19} aria-hidden="true" />
                <span className="sr-only">Read on LinkedIn</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <details className="certificates">
        <summary>Certificates of participation <ChevronDown size={20} /></summary>
        <ul>
          {participation.map(({ year, title, link }) => (
            <li key={link}>
              <a href={post + link} target="_blank" rel="noopener noreferrer">
                <span>{year}</span>{title}<ArrowUpRight size={17} aria-hidden="true" />
                <span className="sr-only">View certificate on LinkedIn</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
