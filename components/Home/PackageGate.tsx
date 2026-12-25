'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './Home.module.css';
import { onceInView, onLayout, prefersReducedMotion } from './motion';

const packages = [
  { name: 'react', verdict: 'fine', allowed: true },
  { name: 'reakt', verdict: 'one letter off', allowed: false },
  { name: 'left-pad', verdict: 'fine, honestly', allowed: true },
  { name: 'totally-not-a-miner', verdict: 'runs an install script', allowed: false },
  { name: 'typescript', verdict: 'fine', allowed: true },
  { name: 'colours-v2-final', verdict: 'published 4 minutes ago', allowed: false },
  { name: 'zod', verdict: 'fine', allowed: true },
  { name: 'free-robux', verdict: 'no', allowed: false },
];

/** Where each blocked package lands: two on the gate, two on top of those. */
const pile = [
  { x: 0.04, row: 1, tilt: 0 },
  { x: 0.36, row: 1, tilt: 0 },
  { x: 0.06, row: 2, tilt: -2 },
  { x: 0.56, row: 2, tilt: 2 },
];

function settle(chute: HTMLElement, drop: boolean) {
  const { clientHeight: height, clientWidth: width } = chute;
  const gate = height * 0.53;
  let floorX = 4;
  let blocked = 0;

  chute.querySelectorAll<HTMLElement>('[data-package]').forEach((box, index) => {
    const { offsetHeight: h, offsetWidth: w } = box;
    const allowed = box.dataset.package === 'allowed';
    let x: number;
    let y: number;
    let tilt = 0;

    if (allowed) {
      x = floorX;
      y = height - h - 2;
      floorX += w + 8;
    } else {
      const spot = pile[blocked];
      blocked += 1;
      x = Math.min(width - w - 4, spot.x * width);
      y = gate - h * spot.row - (spot.row === 2 ? 3 : 0);
      tilt = spot.tilt;
    }

    const rest = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
    box.style.transform = rest;
    if (!drop) {
      return;
    }

    const start = `translate(${x}px, ${-h - 40}px) rotate(${tilt * 6}deg)`;
    const atGate = `translate(${x}px, ${gate - h}px)`;
    const bounce = `translate(${x + 8}px, ${y - 46}px) rotate(${tilt * 4}deg)`;
    box.animate(
      allowed
        ? [
            { transform: start, easing: 'ease-in' },
            { transform: atGate, offset: 0.45 },
            { transform: atGate, offset: 0.6, easing: 'ease-in' },
            { transform: rest },
          ]
        : [
            { transform: start, easing: 'ease-in' },
            { transform: rest, offset: 0.6, easing: 'ease-out' },
            { transform: bounce, offset: 0.78, easing: 'ease-in' },
            { transform: rest },
          ],
      { duration: 1000, delay: index * 190, fill: 'backwards' }
    );
  });
}

export function PackageGate({ children }: { children: ReactNode }) {
  const chute = useRef<HTMLDivElement>(null);

  const install = () => {
    if (chute.current) {
      settle(chute.current, !prefersReducedMotion());
    }
  };

  useEffect(() => {
    const element = chute.current;
    if (!element) {
      return undefined;
    }
    const stopLayout = onLayout(element, () => settle(element, false));
    const stopView = onceInView(element, 0.5, () => settle(element, !prefersReducedMotion()));
    return () => {
      stopLayout();
      stopView();
    };
  }, []);

  return (
    <>
      <div className={styles.copy}>
        {children}
        <button type="button" className={styles.btn} onClick={install}>
          npm install
        </button>
      </div>
      <div
        ref={chute}
        className={styles.chute}
        role="img"
        aria-label="Packages fall towards a gate. react, left-pad, typescript and zod pass. reakt, totally-not-a-miner, colours-v2-final and free-robux are held back."
      >
        <div className={styles.gate} />
        {packages.map(({ name, verdict, allowed }) => (
          <div
            key={name}
            data-package={allowed ? 'allowed' : 'blocked'}
            className={cn(styles.pk, allowed && styles.ok)}
          >
            {name}
            <small>{verdict}</small>
          </div>
        ))}
      </div>
    </>
  );
}
