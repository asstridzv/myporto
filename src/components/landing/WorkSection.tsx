import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import packaging from '@/assets/astrid/packaging.webp';
import ambassador from '@/assets/astrid/ambassador.webp';
import workshops from '@/assets/astrid/workshops.webp';
import recap from '@/assets/astrid/recap.webp';
import { posts, postUrl } from './portfolio';
import { FlowerSprig } from './SectionFlowers';

const projects = [
  {
    title: 'Designing the packaging',
    image: packaging,
    alt: 'My pink carton design laid flat next to a mockup of the box and bottle',
    story: 'For a pharmacy assignment, I designed a box for cough syrup. I had the flat layout, but I wanted to see it on a shelf. I asked Gemini to turn my design into a mockup, and saw the carton and bottle side by side.',
    link: postUrl(posts.recap, 2),
  },
  {
    title: 'Joining Team Google',
    image: ambassador,
    alt: 'My Google Student Ambassador 2026 announcement',
    story: 'I used to think AI tools were mainly for IT students. That first experiment gave me a story to tell in my application. After a video interview and a content submission, I joined the 2026 Google Student Ambassador program.',
    link: postUrl(posts.ambassador),
  },
  {
    title: 'Bringing Gemini to campus',
    image: workshops,
    alt: 'My recap of the campus activities, with group photos and program milestones',
    story: 'I completed four Host on Campus missions about Gemini. Along the way, I reached two milestones in the program: Rising Star and Gemini Achiever.',
    link: postUrl(posts.recap, 6),
  },
  {
    title: 'Sharing what I learned',
    image: recap,
    alt: 'Cover of my illustrated Instagram recap of the ambassador program',
    story: 'I created weekly posts about Gemini, then put together a visual recap. I opened it with the question I had at the start: “What can a pharmacy student do in tech?”',
    link: postUrl(posts.recap),
  },
];

export function WorkSection() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  return (
    <section id="features" className="work-section" aria-labelledby="work-heading">
      <div className="wrap work-layout">
        <header>
          <p className="hand">My work</p>
          <h2 id="work-heading">It started with a <em>medicine box.</em></h2>
        </header>
        <figure className="project-art">
          <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on Instagram`}>
            <img key={project.image} src={project.image} alt={project.alt} loading="lazy" />
          </a>
          <FlowerSprig />
        </figure>
        <div className="project-list">
          {projects.map((entry, index) => {
            const isOpen = index === active;
            return (
              <article key={entry.title}>
                <h3>
                  <button
                    type="button" aria-expanded={isOpen} aria-disabled={isOpen}
                    aria-controls={`project-${index}`} onClick={() => setActive(index)}
                  >
                    <span className="step-number">0{index + 1}</span>{entry.title}
                    {isOpen ? <Minus size={19} /> : <Plus size={19} />}
                  </button>
                </h3>
                <div className="project-story" id={`project-${index}`} hidden={!isOpen}>
                  <p>{entry.story}</p>
                  <a className="text-link" href={entry.link} target="_blank" rel="noopener noreferrer">View Instagram post <ArrowUpRight size={17} /></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
