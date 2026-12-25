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

const POWER_STEPS = 16;

/**
 * One column of light: a crisp green hem fading up through magenta, which grows with power.
 * Stretching a sprite is far cheaper than making a gradient for every ray.
 */
function lightColumn(power: number) {
  const sprite = document.createElement('canvas');
  sprite.width = 1;
  sprite.height = 256;
  const context = sprite.getContext('2d');
  if (context) {
    const gradient = context.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, 'rgba(150, 30, 190, 0)');
    gradient.addColorStop(0.3, `rgba(215, 30, 150, ${0.55 * power})`);
    gradient.addColorStop(0.55, `rgba(110, 150, 140, ${0.2 + 0.25 * power})`);
    gradient.addColorStop(0.8, 'rgba(60, 235, 120, 0.75)');
    gradient.addColorStop(0.95, 'rgba(150, 255, 175, 1)');
    gradient.addColorStop(1, 'rgba(120, 255, 160, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 1, 256);
  }
  return sprite;
}

type Sky = {
  stars: Star[];
  /** Light columns from quiet to full power. */
  columns: HTMLCanvasElement[];
  /** Page size in CSS pixels, and how far down the lowest curtain hangs, from 0 to 1. */
  width: number;
  height: number;
  horizon: number;
};

/** Fine rays inside broad ones, measured in pixels so they stay sharp at any screen width. */
function rayAt(x: number, time: number, curtain: number) {
  const broad = 0.5 + 0.5 * Math.sin(x / 31 + time * 0.7 + curtain * 2.1);
  const medium = 0.5 + 0.5 * Math.sin(x / 9.7 - time * 1.1 + Math.sin(x / 53) * 3 + curtain);
  const fine = 0.5 + 0.5 * Math.sin(x / 3.1 + time * 1.7 + Math.sin(x / 23 + curtain) * 4);
  return broad * 0.4 + medium * 0.35 + fine * 0.25;
}

function paintLights(context: CanvasRenderingContext2D, sky: Sky, time: number, activity: number) {
  const { width, height, horizon } = sky;
  const power = Math.min(1, activity / 260);
  const column = sky.columns[Math.round(power * (POWER_STEPS - 1))];
  const step = width <= 800 ? 1 : 2;
  const span = Math.min(1.2, Math.max(0.5, width / 1200));
  const drop = Math.min(height, 760);

  context.globalCompositeOperation = 'lighter';
  for (let curtain = 0; curtain < 3; curtain += 1) {
    for (let x = 0; x < width; x += step) {
      const u = (x / width) * span;
      const fold =
        Math.sin(u * (5 + curtain * 2) + time * (0.35 + curtain * 0.13) + curtain * 2) +
        0.55 * Math.sin(u * (13 + curtain * 4) - time * 0.6 + curtain);
      const ray = rayAt(x, time, curtain);
      const base = height * horizon + drop * (fold * 0.06 - curtain * 0.11);
      const length = drop * (0.14 + power * 0.36) * (0.45 + ray * 0.75);
      context.globalAlpha = (0.1 + power * 0.75) * (0.12 + ray * ray * 0.88);
      context.drawImage(column, x, base - length, step, length);
    }
  }
  context.globalAlpha = 1;
  context.globalCompositeOperation = 'source-over';
}

function paintSky(context: CanvasRenderingContext2D, sky: Sky, time: number, activity: number) {
  const { width, height } = sky;
  context.fillStyle = '#0a0820';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#fff8ee';
  sky.stars.forEach(({ x, y, size }) => context.fillRect(x * width, y * height, size, size));
  paintLights(context, sky, time, activity);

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
    if (!element || !context) {
      return undefined;
    }

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.8,
      size: Math.random() * 1.6 + 0.5,
    }));
    const sky: Sky = {
      stars,
      columns: Array.from({ length: POWER_STEPS }, (_, i) => lightColumn(i / (POWER_STEPS - 1))),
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
      // Match the offscreen buffer to its CSS size so the curtain columns do
      // not get enlarged from the browser canvas's default 300×150 bitmap.
      lights.canvas.width = width;
      lights.canvas.height = height;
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
