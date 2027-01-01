import { ArrowDown, Instagram, Linkedin } from 'lucide-react';
import portrait from '@/assets/astrid/portrait.webp';
import campus from '@/assets/astrid/campus.webp';
import { FlowerStickers } from './FlowerStickers';
import { discord, instagram, linkedin, posts, postUrl, tiktok } from './portfolio';

export function HeroSection() {
  return (
    <section id="about" className="wrap introduction" aria-labelledby="name">
      <div className="intro-copy">
        <p className="hand greeting">
          <svg viewBox="0 0 48 38" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M33 31 10 34M34 22Q22 14 8 9M41 14 35 2" />
          </svg>
          Hello, I’m
        </p>
        <h1 id="name">Astrid<br /><em>Ekaningsih<svg className="ink-stroke" viewBox="0 0 216 24" aria-hidden="true">
          <path d="M3 19Q85-4 212 9Q126 9 54 21" />
        </svg></em></h1>
        <p className="intro-bio">
          I studied pharmacy at <strong>Bumigora University</strong>. In 2026, I became a <strong>Google Student Ambassador</strong> and shared what I was learning about AI with other students.
        </p>
        <div className="intro-actions">
          <a className="primary-link" href="#features">Explore my work <ArrowDown size={18} /></a>
          <a className="social-circle" href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Astrid on Instagram"><Instagram size={20} /></a>
          <a className="social-circle" href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="Astrid on LinkedIn"><Linkedin size={19} /></a>
          <a className="social-circle" href={tiktok} target="_blank" rel="noopener noreferrer" aria-label="Astrid on TikTok"><span className="social-mark tiktok-mark" /></a>
          <a className="social-circle" href={discord} target="_blank" rel="noopener noreferrer" aria-label="Join Astrid’s Discord community"><span className="social-mark discord-mark" /></a>
        </div>
      </div>
      <div className="portrait-art">
        <div className="portrait-frame">
          <img src={portrait} width="682" height="770" alt="Astrid Ekaningsih in a rose pink hijab and blazer" fetchPriority="high" />
        </div>
        <svg className="star-sketch" viewBox="0 0 108 122" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
          <path d="M42 11C44 45 48 55 78 62C45 64 41 76 37 109C33 79 31 65 4 60C32 56 35 46 42 11Z" fill="#ffe9b3" />
          <path d="M87 3C87 17 92 25 103 29C88 30 84 37 82 49C82 35 78 29 66 26C80 23 84 18 87 3Z" />
        </svg>
        <FlowerStickers />
        <a className="keepsake" href={postUrl(posts.coffee)} target="_blank" rel="noopener noreferrer" aria-label="View my July 2026 post on Instagram">
          <img src={campus} alt="Astrid outdoors in a blue jacket" width="570" height="695" />
          <span className="hand">July ’26</span>
        </a>
      </div>
    </section>
  );
}
