"use client";

import { useEffect, useState, type CSSProperties, type RefObject } from 'react';

import { cn } from '../../lib/utils';

export interface AnimatedBeamProps {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  pulseLength?: number;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  startXOffset?: number;
  startYOffset?: number;
  endXOffset?: number;
  endYOffset?: number;
  className?: string;
}

type Geometry = {
  width: number;
  height: number;
  d: string;
};

const PULSE_LAYERS = 6;

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 4,
  delay = 0,
  pulseLength = 0.25,
  pathColor = 'var(--muted-foreground)',
  pathWidth = 1.5,
  pathOpacity = 0.2,
  gradientStartColor = 'var(--foreground)',
  gradientStopColor = 'color-mix(in oklch, var(--foreground) 15%, transparent)',
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  className,
}: AnimatedBeamProps) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const from = fromRef.current;
    const to = toRef.current;
    if (!container || !from || !to) return;

    const measure = () => {
      const box = container.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const x1 = a.left - box.left + a.width / 2 + startXOffset;
      const y1 = a.top - box.top + a.height / 2 + startYOffset;
      const x2 = b.left - box.left + b.width / 2 + endXOffset;
      const y2 = b.top - box.top + b.height / 2 + endYOffset;
      const reach = (x2 - x1) / 2;
      setGeometry({
        width: box.width,
        height: box.height,
        d: `M ${x1},${y1} C ${x1 + reach},${y1 - curvature} ${x2 - reach},${y2 - curvature} ${x2},${y2}`,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(from);
    observer.observe(to);
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset]);

  if (!geometry) return null;

  const tail = Math.min(Math.max(pulseLength, 0.02), 1);
  const layers = Array.from({ length: PULSE_LAYERS }, (_, index) => {
    const share = (PULSE_LAYERS - index) / PULSE_LAYERS;
    const length = tail * share;
    const headStart = reverse ? 1 : 0;
    const headEnd = reverse ? -tail : 1 + tail;
    const offset = (head: number) => (reverse ? -head : length - head);
    return {
      length,
      from: offset(headStart),
      to: offset(headEnd),
      color: `color-mix(in oklch, ${gradientStartColor} ${Math.round((1 - share) * 100)}%, ${gradientStopColor})`,
    };
  });

  return (
    <>
      <style>
        {`@keyframes beui-animated-beam{from{stroke-dashoffset:var(--beam-from)}to{stroke-dashoffset:var(--beam-to)}}.beui-animated-beam{animation:beui-animated-beam var(--beam-duration) linear infinite;animation-delay:var(--beam-delay);animation-fill-mode:backwards}@media(prefers-reduced-motion:reduce){.beui-animated-beam{display:none}}`}
      </style>
      <svg
        aria-hidden
        fill="none"
        width={geometry.width}
        height={geometry.height}
        viewBox={`0 0 ${geometry.width} ${geometry.height}`}
        className={cn('pointer-events-none absolute top-0 left-0 overflow-visible', className)}
      >
        <path
          d={geometry.d}
          stroke={pathColor}
          strokeWidth={pathWidth}
          strokeOpacity={pathOpacity}
          strokeLinecap="round"
        />
        {layers.map((layer, index) => (
          <path
            key={index}
            d={geometry.d}
            pathLength={1}
            className="beui-animated-beam"
            stroke={layer.color}
            strokeOpacity={0.45}
            strokeWidth={pathWidth}
            strokeLinecap="round"
            strokeDasharray={`${layer.length} ${3 + tail}`}
            strokeDashoffset={layer.from}
            style={
              {
                '--beam-from': layer.from,
                '--beam-to': layer.to,
                '--beam-duration': `${duration}s`,
                '--beam-delay': `${delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </svg>
    </>
  );
}

export default AnimatedBeam;
