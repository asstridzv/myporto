import { useState } from 'react';
import { ArrowUpRight, Gamepad2, Instagram, Play } from 'lucide-react';
import kojieSan from '@/assets/astrid/kojie-san.webp';
import mockup from '@/assets/astrid/mockup.webp';
import welcomeKit from '@/assets/astrid/welcome-kit.webp';
import holiday from '@/assets/astrid/holiday.webp';
import pharmaPublish from '@/assets/astrid/pharmapublish.webp';
import lab from '@/assets/astrid/lab.webp';
import session from '@/assets/astrid/gsa-session.webp';
import qji from '@/assets/astrid/qji.webp';
import { discord, instagram, tiktok } from './portfolio';
import { FlowerPin, FlowerVine } from './SectionFlowers';

const categories = ['All videos', 'Endorsements', 'Pharmacy', 'Campus', 'Lifestyle'] as const;
type Category = typeof categories[number];

const videos = [
  { title: 'Skin prep with Kojie-San', category: 'Endorsements', poster: kojieSan, video: '7718342606471613748' },
  { title: 'How I made my packaging mockup', category: 'Pharmacy', poster: mockup, video: '7612075418790792466' },
  { title: 'Inside my Google welcome kit', category: 'Campus', poster: welcomeKit, reel: 'DZEMm6tTZHm' },
  { title: 'A holiday by the sea', category: 'Lifestyle', poster: holiday, video: '7723181747310972161' },
  { title: 'PharmaPublish with Teman Farmasi', category: 'Endorsements', poster: pharmaPublish, reel: 'DhKaIWDSwdI' },
  { title: 'In the pharmacy lab', category: 'Pharmacy', poster: lab, video: '7628793836415864072' },
  { title: 'A Google Student Ambassador meetup', category: 'Campus', poster: session, reel: 'DXeJnAKk37y' },
  { title: 'QJI 2026 in short clips', category: 'Lifestyle', poster: qji, video: '7663140008840236306' },
] as const;

export function VideosSection() {
  const [active, setActive] = useState<Category>('All videos');
  const [expanded, setExpanded] = useState(false);
  const all = active === 'All videos';
  const matches = all ? videos : videos.filter(item => item.category === active);
  const visible = all && !expanded ? matches.slice(0, 4) : matches;

  return (
    <section className="wrap video-section" id="videos" aria-labelledby="videos-title">
      <header>
        <FlowerVine />
        <p className="hand">On camera</p>
        <h2 id="videos-title">Reels &amp; <em>TikToks.</em></h2>
      </header>
      <div className="video-filters" role="group" aria-label="Filter videos">
        {categories.map(category => (
          <button key={category} type="button" aria-pressed={active === category} aria-controls="video-list"
            onClick={() => setActive(category)}>{category}</button>
        ))}
      </div>
      <ul id="video-list" className="video-grid" aria-live="polite">
        {visible.map(item => {
          const reel = 'reel' in item;
          const href = reel ? `${instagram}reel/${item.reel}/` : `${tiktok}/video/${item.video}`;
          return (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <div className="video-cover">
                  <img src={item.poster} alt="" width="336" height="492" loading="lazy" />
                  <span className="video-platform">
                    {reel ? <Instagram size={15} /> : <span className="social-mark tiktok-mark" />}
                    {reel ? 'Instagram' : 'TikTok'}
                  </span>
                  {!reel && <span className="video-play"><Play size={19} fill="currentColor" /></span>}
                </div>
                <span className="video-category">{item.category}</span>
                <h3>{item.title} <ArrowUpRight size={18} /></h3>
              </a>
            </li>
          );
        })}
      </ul>
      {all && (
        <button className="video-more text-link" type="button" aria-controls="video-list" aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}>{expanded ? 'Show fewer videos' : `Show all ${videos.length} videos`}</button>
      )}
      <div className="live-invite" id="live">
        <FlowerPin />
        <Gamepad2 className="live-gamepad" size={62} strokeWidth={1.35} aria-hidden="true" />
        <div>
          <h3>TikTok LIVE <em>with @asstridzv</em></h3>
          <p>I go live regularly to chat and play games like Mobile Legends. Some streams draw hundreds of viewers. Come say hi, or join the conversation on Discord between streams.</p>
        </div>
        <div className="live-links">
          <a className="primary-link" href={`${tiktok}/live`} target="_blank" rel="noopener noreferrer"><span className="social-mark tiktok-mark" /> TikTok LIVE <ArrowUpRight size={16} /></a>
          <a className="connect-link" href={discord} target="_blank" rel="noopener noreferrer"><span className="social-mark discord-mark" /> Join Discord <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
