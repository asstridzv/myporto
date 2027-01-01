import { ArrowUp, ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { instagram, linkedin } from './portfolio';

export function FooterSection() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>Let’s <em>connect.</em></h2>
            <p>Want to talk about pharmacy, AI, or student life? Send me a message.</p>
          </div>
          <div className="contact-links">
            <a href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} /> @asstridzv <ArrowUpRight size={19} /></a>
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
