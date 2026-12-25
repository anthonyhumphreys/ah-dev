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

/** One column of light, one pixel wide. Stretching a sprite is far cheaper than new gradients. */
function lightColumn(stops: [number, string][]) {
  const sprite = document.createElement('canvas');
  sprite.width = 1;
  sprite.height = 128;
  const context = sprite.getContext('2d');
  if (context) {
    const gradient = context.createLinearGradient(0, 0, 0, 128);
    stops.forEach(([offset, colour]) => gradient.addColorStop(offset, colour));
    context.fillStyle = gradient;
    context.fillRect(0, 0, 1, 128);
  }
  return sprite;
}

type Sky = {
  stars: Star[];
  /** A small canvas for the curtains. Scaling it up blends the columns together. */
  lights: CanvasRenderingContext2D;
  green: HTMLCanvasElement;
  magenta: HTMLCanvasElement;
  /** Page size in CSS pixels, and how far down the lowest curtain hangs, from 0 to 1. */
  width: number;
  height: number;
  horizon: number;
};

function paintSky(context: CanvasRenderingContext2D, sky: Sky, time: number, activity: number) {
  const { width, height, lights } = sky;
  const { width: columns, height: rows } = lights.canvas;
  const power = Math.min(1, activity / 260);
  // Narrow screens get fewer, wider folds instead of the same number squeezed together.
  const span = Math.min(1.2, Math.max(0.4, width / 1200));

  lights.globalAlpha = 1;
  lights.globalCompositeOperation = 'source-over';
  lights.clearRect(0, 0, columns, rows);
  lights.globalCompositeOperation = 'lighter';
  for (let curtain = 0; curtain < 3; curtain += 1) {
    for (let i = 0; i < columns; i += 1) {
      const u = (i / columns) * span;
      const fold =
        Math.sin(u * (5 + curtain * 2) + time * (0.35 + curtain * 0.13) + curtain * 2) +
        0.55 * Math.sin(u * (13 + curtain * 4) - time * 0.6 + curtain);
      const ray = 0.5 + 0.5 * Math.sin(u * (70 + curtain * 23) + time * 1.3 + fold * 4);
      const base = rows * (sky.horizon - curtain * 0.09 + fold * 0.06);
      const length = rows * (0.18 + power * 0.46) * (0.6 + ray * 0.4);
      const alpha = (0.09 + power * 0.42) * (0.35 + ray * 0.65);
      lights.globalAlpha = alpha;
      lights.drawImage(sky.green, i, base - length, 1, length);
      lights.globalAlpha = alpha * power * 0.8;
      lights.drawImage(sky.magenta, i, base - length, 1, length);
    }
  }

  context.fillStyle = '#0a0820';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#fff8ee';
  sky.stars.forEach(({ x, y, size }) => context.fillRect(x * width, y * height, size, size));
  context.globalCompositeOperation = 'lighter';
  context.drawImage(lights.canvas, 0, 0, width, height);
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
  const alert = useRef<HTMLDivElement>(null);
  const poke = useRef<() => void>(() => {});
  const [reading, setReading] = useState(QUIET);
  const level = levelFor(reading);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    const lights = document.createElement('canvas').getContext('2d');
    if (!element || !context || !lights) {
      return undefined;
    }

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.8,
      size: Math.random() * 1.6 + 0.5,
    }));
    const sky: Sky = {
      stars,
      lights,
      green: lightColumn([
        [0.3, 'rgba(70, 240, 120, 0)'],
        [0.78, 'rgb(70, 240, 120)'],
        [0.9, 'rgba(120, 250, 150, 0.7)'],
        [1, 'rgba(150, 255, 170, 0)'],
      ]),
      magenta: lightColumn([
        [0, 'rgba(190, 40, 150, 0)'],
        [0.35, 'rgb(215, 30, 150)'],
        [0.75, 'rgba(200, 40, 140, 0)'],
      ]),
      width: 0,
      height: 0,
      horizon: 0.62,
    };
    const still = prefersReducedMotion();
    let activity = QUIET;
    let target = QUIET;
    let time = 0;
    let previous = 0;
    let frame = 0;

    const draw = () => {
      paintSky(context, sky, time, activity);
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
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) {
        return;
      }
      const density = Math.min(2, window.devicePixelRatio || 1);
      element.width = width * density;
      element.height = height * density;
      context.setTransform(density, 0, 0, density, 0, 0);
      context.imageSmoothingQuality = 'high';
      lights.canvas.width = Math.ceil(width / 4);
      lights.canvas.height = Math.ceil(height / 4);
      sky.width = width;
      sky.height = height;
      // On phones the copy fills the top, so hang the lights in the gap above the alert.
      const alertTop = (alert.current?.offsetTop ?? height) / height;
      sky.horizon = width <= 800 ? alertTop - 0.05 : 0.62;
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
      <div ref={alert} className={styles.alert} style={{ '--lv': level.colour } as CSSProperties}>
        <b role="status">{level.label}</b>
        <span>{reading} nT</span>
        <small>Pretend readings. Please don’t drive to Scotland.</small>
      </div>
    </>
  );
}
