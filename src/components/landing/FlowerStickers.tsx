import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { Blossom, PressedFlower } from './PressedFlower';

function reset(button: HTMLButtonElement) {
  button.removeAttribute('style');
}

// Read geometry once per gesture. Moving only the translate layer preserves the
// arrangement's original angle and the independent sway of its SVG.
function measureMove(button: HTMLButtonElement) {
  const frame = button.closest('.portrait-art') ?? button.parentElement!;
  const area = frame.getBoundingClientRect();
  const box = button.getBoundingClientRect();
  const [x, y = 0] = (button.style.translate || '0').split(' ').map(parseFloat);
  const left = Math.min(0, Math.max(4, area.left - 12) - box.left);
  const right = Math.max(0, Math.min(document.documentElement.clientWidth - 4, area.right + 12) - box.right);
  const top = Math.min(0, area.top - 32 - box.top);
  const base = button.querySelector('.pressed-flower')?.getBoundingClientRect().bottom ?? box.bottom;
  const bottom = Math.max(0, area.bottom + 12 - base);
  const controls = Array.from(frame.querySelectorAll('a, button, summary'))
    .filter(el => el !== button)
    .map(el => {
      const r = el.getBoundingClientRect();
      // A flower may decorate the edge of a photo, but never its center.
      if (el.querySelector('img')) return new DOMRect(r.x + r.width / 2, r.y + r.height / 2, 1, 1);
      return r;
    });

  function blocked(dx: number, dy: number) {
    return controls.some(r => box.left + dx < r.right && box.right + dx > r.left &&
      box.top + dy < r.bottom && box.bottom + dy > r.top);
  }

  return (dx: number, dy: number) => {
    dx = Math.min(right, Math.max(left, dx));
    dy = Math.min(bottom, Math.max(top, dy));
    // Slide along a link instead of sticking when a diagonal drag reaches it.
    if (blocked(dx, dy)) {
      if (!blocked(dx, 0)) dy = 0;
      else if (!blocked(0, dy)) dx = 0;
      else return;
    }
    button.style.translate = `${x + dx}px ${y + dy}px`;
  };
}

function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>) {
  const button = event.currentTarget;
  switch (event.key) {
    case 'Home': reset(button); break;
    case 'ArrowRight': measureMove(button)(16, 0); break;
    case 'ArrowLeft': measureMove(button)(-16, 0); break;
    case 'ArrowDown': measureMove(button)(0, 16); break;
    case 'ArrowUp': measureMove(button)(0, -16); break;
    default: return;
  }
  event.preventDefault();
}

type FlowerProps = { className: string; label: string; children: ReactNode };
type Drag = { id: number; x: number; y: number; move: (dx: number, dy: number) => void };

export function MovableFlower({ className, label, children }: FlowerProps) {
  const drag = useRef<Drag | null>(null);

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, move: measureMove(event.currentTarget) };
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const grip = drag.current;
    if (!grip || grip.id !== event.pointerId) return;
    grip.move(event.clientX - grip.x, event.clientY - grip.y);
  }

  return (
    <button type="button" className={`flower-sticker ${className}`} aria-label={label}
      aria-describedby="flower-help" title="Drag to arrange · Double-click to reset"
      onPointerDown={start} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}
      onKeyDown={moveWithKeys} onDoubleClick={event => reset(event.currentTarget)}>
      {children}
    </button>
  );
}

export function FlowerStickers() {
  useEffect(() => {
    // Re-dock stickers when the page reflows, not when a mobile address bar hides.
    let width = window.innerWidth;
    function reflow() {
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      document.querySelectorAll<HTMLButtonElement>('.flower-sticker[style]').forEach(reset);
    }
    window.addEventListener('resize', reflow);
    return () => window.removeEventListener('resize', reflow);
  }, []);

  return (
    <div className="flower-stickers">
      <span id="flower-help" className="sr-only">Drag to arrange, or use the arrow keys. Double-click or press Home to reset.</span>
      <span className="hand flower-hint" aria-hidden="true">Drag me
        <svg viewBox="0 0 59 37" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <path d="M3 5c5 21 34 27 52 13m-10-3 11 2-6 10" />
        </svg>
      </span>
      <MovableFlower className="stem" label="Pink cosmos"><PressedFlower /></MovableFlower>
      <MovableFlower className="honey" label="Golden cosmos"><Blossom /></MovableFlower>
      <MovableFlower className="lilac" label="Lilac cosmos"><Blossom /></MovableFlower>
    </div>
  );
}
