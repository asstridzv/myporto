import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import mandalika from '@/assets/astrid/mandalika.webp';
import grandPrix from '@/assets/astrid/grand-prix.webp';
import menataHati from '@/assets/astrid/menata-hati.webp';
import coffee from '@/assets/astrid/coffee.webp';
import coast from '@/assets/astrid/coast.webp';
import { posts, postUrl } from './portfolio';
import { FlowerVine } from './SectionFlowers';

const moments = [
  { post: posts.mandalika, date: '25 Dec 2026', title: 'Back in Mandalika', image: mandalika, alt: 'A seaside portrait on the rocks at Mandalika' },
  { post: posts.grandPrix, date: '12 Oct 2026', title: 'A day at the GP', image: grandPrix, alt: 'Watching the track from the grandstand' },
  { post: posts.menataHati, date: '25 Sep 2026', title: 'Menata Hati', image: menataHati, alt: 'Standing in front of the Menata Hati event poster in Lombok' },
  { post: posts.coffee, date: '09 Jul 2026', title: 'A little coffee break', image: coffee, alt: 'A sunny afternoon among the trees' },
  { post: posts.coast, date: '27 Jan 2025', title: 'By the sea', image: coast, alt: 'Sitting in the sun on a rocky beach' },
];

export function JournalSection() {
  const strip = useRef<HTMLUListElement>(null);
  function move(direction: number) {
    const photos = strip.current;
    if (!photos) return;
    const last = photos.scrollWidth - photos.clientWidth;
    const step = photos.children[1].getBoundingClientRect().left - photos.children[0].getBoundingClientRect().left;
    let left = photos.scrollLeft + step * direction;
    if (direction > 0 && photos.scrollLeft >= last - 1) left = 0;
    if (direction < 0 && photos.scrollLeft <= 1) left = last;
    photos.scrollTo({ left });
  }

  return (
    <section id="journal" className="journal" aria-labelledby="journal-heading">
      <div className="wrap">
        <header>
          <div>
            <p className="hand">Photo journal</p>
            <h2 id="journal-heading">Outside <em>class.</em></h2>
          </div>
          <FlowerVine />
          <div className="journal-controls">
            <button type="button" className="social-circle" aria-label="Previous photos" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
            <button type="button" className="social-circle" aria-label="Next photos" onClick={() => move(1)}><ArrowRight size={20} /></button>
          </div>
        </header>
        <ul ref={strip} aria-label="Instagram posts">
          {moments.map(({ post, image, title, alt, date }) => (
            <li key={post}>
              <a href={postUrl(post)} target="_blank" rel="noopener noreferrer">
                <div><img src={image} loading="lazy" alt={alt} /></div>
                <h3>{title} <ArrowUpRight size={18} /></h3>
                <span>{date}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
