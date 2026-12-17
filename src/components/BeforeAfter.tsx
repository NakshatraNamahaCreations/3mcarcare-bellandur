'use client';

import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const onDown = (e: PointerEvent) => {
    dragging.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    move(e.clientX);
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] w-full cursor-ew-resize touch-none overflow-hidden bg-night shadow-2xl select-none"
      onPointerDown={onDown}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src="/images/after-img.png" alt="Car after professional detailing" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src="/images/before-img.png" alt="Car before professional detailing" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" draggable={false} />
      </div>

      <span className="absolute top-4 left-4 border border-white/30 bg-night/80 px-3 py-1.5 font-heading text-[10px] font-extrabold tracking-widest text-white uppercase">
        Before
      </span>
      <span className="absolute top-4 right-4 bg-brand px-3 py-1.5 font-heading text-[10px] font-extrabold tracking-widest text-white uppercase">
        After
      </span>

      <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after"
          className="sr-only"
        />
        <span className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 grid-flow-col place-items-center rounded-full border-2 border-brand bg-white text-brand shadow-lg">
          <FiChevronLeft className="-mr-1" />
          <FiChevronRight className="-ml-1" />
        </span>
      </div>
    </div>
  );
}
