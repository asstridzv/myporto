import { ArrowUp, ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { discord, instagram, linkedin, tiktok } from './portfolio';
import { Bouquet } from './SectionFlowers';

export function FooterSection() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>Let’s <em>connect.</em></h2>
            <p>Have an idea for a collaboration, a campus event or a video? Send me a message.</p>
          </div>
          <Bouquet />
          <div className="contact-links">
            <a href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} /> Instagram · @asstridzv <ArrowUpRight size={19} /></a>
            <a href={tiktok} target="_blank" rel="noopener noreferrer"><span className="social-mark tiktok-mark" /> TikTok · @asstridzv <ArrowUpRight size={19} /></a>
            <a href={discord} target="_blank" rel="noopener noreferrer"><span className="social-mark discord-mark" /> Discord · arnevya’s area <ArrowUpRight size={19} /></a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19} /> LinkedIn <ArrowUpRight size={19} /></a>
          </div>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} Astrid Ekaningsih</span>
          <a href="#about">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
