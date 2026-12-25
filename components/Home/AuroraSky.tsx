'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Goblin } from './art';
import styles from './Home.module.css';
import { prefersReducedMotion } from './motion';

const QUIET = 18;
const PEAK = 300;
const levels = [
  { from: 200, label: 'Red alert. Get out!', colour: '#ff4133' },
  { from: 100, label: 'Amber alert. Coat on.', colour: '#ff8d2f' },
  { from: 50, label: 'Something’s stirring', colour: '#ffe14a' },
  { from: 0, label: 'All quiet', colour: '#b4f02c' },
];

export const levelFor = (activity: number) =>
  levels.find((level) => activity >= level.from) ?? levels[levels.length - 1];

type Star = { x: number; y: number; size: number };

function paintSky(
  context: CanvasRenderingContext2D,
  stars: Star[],
  time: number,
  activity: number
) {
  const { width, height } = context.canvas;
  const power = Math.min(1, activity / 260);
  context.globalCompositeOperation = 'source-over';
  context.fillStyle = '#0a0820';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#fff8ee';
  stars.forEach(({ x, y, size }) => context.fillRect(x * width, y * height, size, size));

  // Three curtains of vertical rays, added together like light.
  context.globalCompositeOperation = 'lighter';
  const strips = Math.ceil(width / 5);
  for (let curtain = 0; curtain < 3; curtain += 1) {
    for (let i = 0; i < strips; i += 1) {
      const u = i / strips;
      const fold =
        Math.sin(u * (5 + curtain * 2) + time * (0.35 + curtain * 0.13) + curtain * 2) +
        0.55 * Math.sin(u * (13 + curtain * 4) - time * 0.6 + curtain);
      const ray = 0.5 + 0.5 * Math.sin(u * (70 + curtain * 23) + time * 1.3 + fold * 4);
      const base = height * (0.62 - curtain * 0.1) + fold * height * 0.075;
      const length = height * (0.16 + power * 0.48) * (0.55 + ray * 0.45);
      const alpha = (0.05 + power * 0.34) * (0.35 + ray * 0.65);
      const light = context.createLinearGradient(0, base - length, 0, base + 16);
      light.addColorStop(0, 'rgba(190, 40, 150, 0)');
      light.addColorStop(0.35, `rgba(200, 40, 140, ${alpha * power * 0.8})`);
      light.addColorStop(0.78, `rgba(70, 240, 120, ${alpha})`);
      light.addColorStop(1, 'rgba(150, 255, 170, 0)');
      context.fillStyle = light;
      context.fillRect(i * 5, base - length, 5, length + 16);
    }
  }

  context.globalCompositeOperation = 'source-over';
  context.fillStyle = '#050410';
  context.beginPath();
  context.moveTo(0, height);
  for (let x = 0; x <= width + 12; x += 12) {
    const u = x / width;
    context.lineTo(x, height * (0.9 - Math.sin(u * 7 + 1) * 0.028 - Math.sin(u * 17) * 0.01));
  }
  context.lineTo(width, height);
  context.fill();
}

export function AuroraSky({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const poke = useRef<() => void>(() => {});
  const [reading, setReading] = useState(QUIET);
  const level = levelFor(reading);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) {
      return undefined;
    }

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.8,
      size: Math.random() * 1.6 + 0.5,
    }));
    const still = prefersReducedMotion();
    let activity = QUIET;
    let target = QUIET;
    let time = 0;
    let previous = 0;
    let frame = 0;

    const draw = () => {
      paintSky(context, stars, time, activity);
      setReading(Math.round(activity));
    };
    // Activity chases the target, while the target drifts back to quiet.
    const tick = (now: number) => {
      const delta = Math.min(0.05, (now - previous) / 1000);
      previous = now;
      time += delta;
      target += (QUIET - target) * delta * 0.16;
      activity += (target - activity) * delta * 2.6;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const scale = Math.min(1, 1100 / (element.clientWidth || 1));
      element.width = element.clientWidth * scale;
      element.height = element.clientHeight * scale;
      draw();
    });
    resize.observe(element);

    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    view.observe(element);

    poke.current = () => {
      if (!still) {
        target = Math.min(PEAK, target + 95);
        return;
      }
      // Without motion, each press shows the next level and then starts over.
      activity = activity >= 200 ? QUIET : activity + 95;
      draw();
    };

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <Goblin className={styles.lookout} />
      <div className={styles.copy}>
        {children}
        <button type="button" className={styles.btn} onClick={() => poke.current()}>
          Poke the sun
        </button>
      </div>
      <div className={styles.alert} style={{ '--lv': level.colour } as CSSProperties}>
        <b role="status">{level.label}</b>
        <span>{reading} nT</span>
        <small>Pretend readings. Please don’t drive to Scotland.</small>
      </div>
    </>
  );
}
