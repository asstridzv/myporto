import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Blossom } from './PressedFlower';

const preference = 'astrid.flowers';
const particleCount = 30;

const petalDrift = (
  <>
    <div className="sakura-rain"><i /><i /><i /><i /><i /><i /><i /></div>
    <div className="sakura-rain right"><i /><i /><i /><i /><i /><i /><i /></div>
  </>
);

export function FlowerEffects() {
  const [paused, setPaused] = useState(true);
  const [reduced, setReduced] = useState(false);
  const active = !reduced && !paused;
  const layer = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    try {
      setPaused(localStorage.getItem(preference) === 'off');
    } catch {
      setPaused(false);
    }
    return () => media.removeEventListener('change', sync);
  }, []);

  function switchEffects() {
    setPaused(!paused);
    try {
      localStorage.setItem(preference, paused ? 'on' : 'off');
    } catch {
      // The control still works for this visit if storage is blocked.
    }
  }

  useEffect(() => {
    if (!active) return;
    const field = layer.current!;
    const follower = field.querySelector<HTMLElement>('.cursor-bloom')!;
    const particles = field.querySelectorAll<HTMLElement>('.flower-trail > span');
    const animations: Animation[] = [];
    let cursor = 0;
    let x = 0, y = 0, lastX = -100, lastY = -100, lastTime = -100;
    let frame = 0;

    // A fixed ring of sprites bounds rapid clicks without rendering React on pointer moves.
    function scatter(cx: number, cy: number, dx: number, dy: number, scale: number, duration: number) {
      const index = cursor++ % particles.length;
      const petal = particles[index];
      animations[index]?.cancel();
      const angle = index * 137;
      animations[index] = petal.animate([
        { transform: `translate(${cx}px, ${cy}px) rotate(${angle}deg) scale(.1)`, opacity: 0 },
        { transform: `translate(${cx + dx * .63}px, ${cy + dy * .72 - 9}px) rotate(${angle + 40}deg) scale(${scale})`, opacity: .93, offset: .32 },
        { transform: `translate(${cx + dx}px, ${cy + dy + 15}px) rotate(${angle + 126}deg) scale(.12)`, opacity: 0 },
      ], { duration, easing: 'ease-out' });
    }

    function follow(time: number) {
      frame = 0;
      follower.style.transform = `translate(${x + 10}px, ${y + 12}px)`;
      follower.hidden = false;
      if (time - lastTime < 42 || (x - lastX) ** 2 + (y - lastY) ** 2 < 28 ** 2) return;
      lastTime = time;
      lastX = x;
      lastY = y;
      scatter(x + 12, y + 13, Math.random() * 36 - 18, 20 + Math.random() * 20, .45 + Math.random() * .34, 860);
    }

    function track(event: PointerEvent) {
      if (!event.isPrimary || event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(follow);
    }

    function leave() {
      cancelAnimationFrame(frame);
      frame = 0;
      follower.hidden = true;
    }

    function bloom(event: MouseEvent) {
      if (!(event.target instanceof Element) || toggle.current?.contains(event.target)) return;
      let cx = event.clientX, cy = event.clientY;
      if (!event.detail) {
        const sticker = event.target.closest('.flower-sticker');
        if (!sticker) return;
        const bounds = sticker.getBoundingClientRect();
        cx = bounds.left + bounds.width / 2;
        cy = bounds.top + bounds.height / 2;
      }
      scatter(cx, cy, 0, 0, 1.42, 740);
      const start = Math.random() * Math.PI;
      for (let n = 0; n < 8; n++) {
        const theta = start + n * Math.PI / 4;
        const radius = n % 2 ? 60 : 94;
        scatter(cx, cy, radius * Math.cos(theta), radius * Math.sin(theta), n % 2 ? .56 : .82, 980 + n * 34);
      }
    }

    window.addEventListener('pointermove', track, { passive: true });
    window.addEventListener('click', bloom, true);
    document.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    return () => {
      window.removeEventListener('pointermove', track);
      window.removeEventListener('click', bloom, true);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('blur', leave);
      leave();
      for (const animation of animations) animation.cancel();
    };
  }, [active]);

  return (
    <>
      <button className="flower-switch" type="button" ref={toggle} hidden={reduced}
        aria-label="Flower effects" aria-pressed={active} title={active ? 'Pause flower effects' : 'Play flower effects'}
        onClick={switchEffects}>
        <Blossom />
        <span>{active ? <Pause size={9} fill="currentColor" /> : <Play size={9} fill="currentColor" />}</span>
      </button>
      {active && (
        <div className="flower-layer" ref={layer} aria-hidden="true">
          {petalDrift}
          <span className="drifting-petal honey"><Blossom /></span>
          <span className="drifting-petal lilac"><Blossom /></span>
          <span className="cursor-bloom" hidden><Blossom /></span>
          <div className="flower-trail">
            {Array.from({ length: particleCount }, (_, i) => <span key={i}><Blossom /></span>)}
          </div>
        </div>
      )}
    </>
  );
}
