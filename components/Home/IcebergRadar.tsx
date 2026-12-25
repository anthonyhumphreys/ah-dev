'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './Home.module.css';
import { onceInView, onLayout } from './motion';

type Blip = { size: number; iceberg: boolean; confidence: number; outline: number[] };
type PlacedBlip = Blip & { x: number; y: number };

function seeded(start: number) {
  let seed = start;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const random = seeded(11);
const blips: Blip[] = Array.from({ length: 34 }, () => {
  const iceberg = random() < 0.5;
  return {
    size: 7 + random() * 17,
    iceberg,
    confidence: iceberg ? 0.42 + random() * 0.55 : 0.12 + random() * 0.62,
    outline: Array.from({ length: 9 }, () => 0.6 + random() * 0.6),
  };
});

/** Scatters blips clear of the copy, the control and each other. Drops any that don't fit. */
function placeBlips(canvas: HTMLCanvasElement, obstacles: Element[]): PlacedBlip[] {
  const origin = canvas.getBoundingClientRect();
  const blocked = obstacles.map((element) => element.getBoundingClientRect());
  const next = seeded(11);
  const placed: (PlacedBlip & { reach: number })[] = [];

  blips.forEach((blip) => {
    const reach = blip.size * 1.9 + 6;
    for (let attempt = 0; attempt < 300; attempt += 1) {
      const x = reach + next() * (canvas.width - 2 * reach);
      const y = reach + 18 + next() * (canvas.height - 2 * reach - 18);
      const hidden = blocked.some(
        (box) =>
          x + reach > box.left - origin.left &&
          x - reach < box.right - origin.left &&
          y + reach > box.top - origin.top &&
          y - reach - 18 < box.bottom - origin.top
      );
      const crowded = placed.some(
        (other) =>
          Math.abs(other.x - x) < other.reach + reach &&
          Math.abs(other.y - y) < other.reach + reach + 18
      );
      if (!hidden && !crowded) {
        placed.push({ ...blip, x, y, reach });
        break;
      }
    }
  });
  return placed;
}

function paintSea(context: CanvasRenderingContext2D, placed: PlacedBlip[]) {
  const { width, height } = context.canvas;
  const image = context.createImageData(width, height);
  const { data } = image;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      const swell = 0.55 + 0.45 * Math.sin(x * 0.012 + Math.sin(y * 0.009) * 3 + y * 0.02);
      const speckle = Math.random() ** 3 * swell;
      data[i] = 6 + speckle * 50;
      data[i + 1] = 29 + speckle * 92;
      data[i + 2] = 51 + speckle * 112;
      data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);

  placed.forEach(({ x, y, size, outline, confidence }) => {
    context.beginPath();
    outline.forEach((scale, i) => {
      const angle = (i / outline.length) * Math.PI * 2;
      context.lineTo(x + Math.cos(angle) * size * scale * 1.3, y + Math.sin(angle) * size * scale);
    });
    context.closePath();
    context.fillStyle = `rgba(226, 246, 255, ${0.25 + confidence * 0.72})`;
    context.fill();
  });
  return context.getImageData(0, 0, width, height);
}

function describe(placed: PlacedBlip[], threshold: number) {
  const flagged = placed.filter((blip) => blip.confidence * 100 >= threshold);
  const waves = flagged.filter((blip) => !blip.iceberg).length;
  const missed = placed.filter((blip) => blip.iceberg && !flagged.includes(blip)).length;
  const wavesText = waves ? `${waves} ${waves === 1 ? 'is' : 'are'} just waves` : 'No waves';
  return `${flagged.length} flagged. ${wavesText}, and you’ve missed ${missed || 'no'} real ${missed === 1 ? 'iceberg' : 'icebergs'}.`;
}

type Scan = { sea: ImageData; placed: PlacedBlip[] };

export function IcebergRadar({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const [scan, setScan] = useState<Scan | null>(null);
  const [threshold, setThreshold] = useState(60);

  // Paint the sea when the section first appears, and again if its size changes.
  useEffect(() => {
    const element = canvas.current;
    if (!element) {
      return undefined;
    }
    let stopLayout: (() => void) | undefined;
    let timer: number | undefined;
    const stopView = onceInView(element, 0, () => {
      stopLayout = onLayout(element, () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          const context = element.getContext('2d', { willReadFrequently: true });
          if (!context || !copy.current || !dial.current || !element.clientWidth) {
            return;
          }
          element.width = element.clientWidth;
          element.height = element.clientHeight;
          const placed = placeBlips(
            element,
            Array.from(copy.current.children).concat(dial.current)
          );
          setScan({ sea: paintSea(context, placed), placed });
        }, 60);
      });
    });
    return () => {
      stopView();
      stopLayout?.();
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!scan || !context) {
      return;
    }
    context.putImageData(scan.sea, 0, 0);
    context.lineWidth = 3;
    context.strokeStyle = '#b4f02c';
    context.fillStyle = '#b4f02c';
    context.font = `600 15px ${getComputedStyle(context.canvas).fontFamily}`;
    scan.placed
      .filter((blip) => blip.confidence * 100 >= threshold)
      .forEach(({ x, y, size, confidence }) => {
        const half = size * 1.9;
        context.strokeRect(x - half, y - half, half * 2, half * 2);
        context.fillText(`${Math.round(confidence * 100)}%`, x - half, y - half - 8);
      });
  }, [scan, threshold]);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <div ref={copy} className={styles.copy}>
        {children}
      </div>
      <div ref={dial} className={styles.dial}>
        <label htmlFor="iceberg-confidence">
          <span>Only show me ones you’re sure about</span>
          <output htmlFor="iceberg-confidence">{threshold}%</output>
        </label>
        <input
          id="iceberg-confidence"
          type="range"
          min={10}
          max={95}
          value={threshold}
          onChange={(event) => setThreshold(Number(event.target.value))}
        />
        <p role="status">{scan ? describe(scan.placed, threshold) : 'Scanning…'}</p>
        <small>Toy radar with made-up data. No ships were harmed.</small>
      </div>
    </>
  );
}
