import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { Blossom, PressedFlower } from './PressedFlower';

const stickers = [
  { kind: 'stem', name: 'Pink cosmos' },
  { kind: 'honey', name: 'Golden cosmos' },
  { kind: 'lilac', name: 'Lilac cosmos' },
];

function place(button: HTMLButtonElement, x: number, y: number) {
  const stem = button.classList.contains('stem');
  // Keep the stem inside the portrait and the taped photo available as a link.
  x = Math.min(stem ? 79 : 96, Math.max(5, x));
  y = Math.min(stem ? 66 : 95, Math.max(stem ? 12 : 5, y));
  if (x > 63 && y > 53) {
    if (x - 63 < y - 53) x = 63;
    else y = 53;
  }
  button.style.left = `${x}%`;
  button.style.top = `${y}%`;
}

function reset(button: HTMLButtonElement) {
  button.removeAttribute('style');
}

function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>) {
  const button = event.currentTarget;
  if (event.key === 'Home') {
    event.preventDefault();
    reset(button);
    return;
  }
  const frame = button.parentElement!;
  const x = button.offsetLeft / frame.clientWidth * 100;
  const y = button.offsetTop / frame.clientHeight * 100;
  switch (event.key) {
    case 'ArrowRight': place(button, x + 4, y); break;
    case 'ArrowLeft': place(button, x - 4, y); break;
    case 'ArrowDown': place(button, x, y + 4); break;
    case 'ArrowUp': place(button, x, y - 4); break;
    default: return;
  }
  event.preventDefault();
}

export function FlowerStickers() {
  const drag = useRef<{ id: number; dx: number; dy: number; width: number; height: number } | null>(null);

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const button = event.currentTarget;
    const frame = button.parentElement!;
    button.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      dx: event.clientX - button.offsetLeft,
      dy: event.clientY - button.offsetTop,
      width: frame.clientWidth,
      height: frame.clientHeight,
    };
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const grip = drag.current;
    if (!grip || grip.id !== event.pointerId) return;
    place(event.currentTarget, (event.clientX - grip.dx) / grip.width * 100, (event.clientY - grip.dy) / grip.height * 100);
  }

  return (
    <div className="flower-stickers">
      <span id="flower-help" className="sr-only">Drag to arrange, or use the arrow keys. Double-click or press Home to reset.</span>
      <span className="hand flower-hint" aria-hidden="true">Drag me
        <svg viewBox="0 0 59 37" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <path d="M3 5c5 21 34 27 52 13m-10-3 11 2-6 10" />
        </svg>
      </span>
      {stickers.map(({ kind, name }) => (
        <button type="button" key={kind} className={`flower-sticker ${kind}`}
          aria-label={name} aria-describedby="flower-help" title="Drag to arrange · Double-click to reset"
          onPointerDown={start} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={moveWithKeys} onDoubleClick={event => reset(event.currentTarget)}>
          {kind === 'stem' ? <PressedFlower /> : <Blossom />}
        </button>
      ))}
    </div>
  );
}
