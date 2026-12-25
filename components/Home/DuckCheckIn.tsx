'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Duck } from './art';
import styles from './Home.module.css';

const SECONDS = 20;
const prompt = 'Shoo the ducks, then check in.';
const ducks = [
  { left: 9, top: 53, faces: 1 },
  { left: 34, top: 49, faces: -1 },
  { left: 59, top: 53, faces: 1 },
  { left: 16, top: 63, faces: -1 },
  { left: 43, top: 62, faces: 1 },
  { left: 64, top: 64, faces: -1 },
];

type Phase = 'waiting' | 'running' | 'over';

export function DuckCheckIn() {
  const [phase, setPhase] = useState<Phase>('waiting');
  const [secondsLeft, setSecondsLeft] = useState(SECONDS);
  const [gone, setGone] = useState<number[]>([]);
  const [message, setMessage] = useState(prompt);
  const flock = useRef<HTMLDivElement>(null);
  const checkIn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (phase !== 'running') {
      return undefined;
    }
    const end = performance.now() + SECONDS * 1000;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((end - performance.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        setPhase('over');
        setMessage('Lecture’s over. The ducks win.');
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [phase]);

  const start = () => setPhase((current) => (current === 'waiting' ? 'running' : current));

  const shoo = (index: number) => {
    start();
    setGone((current) => [...current, index]);
    const next = ducks.findIndex((_, i) => i !== index && !gone.includes(i));
    const target =
      next === -1 ? checkIn.current : flock.current?.querySelectorAll('button').item(next);
    target?.focus({ preventScroll: true });
  };

  const press = () => {
    if (phase === 'over') {
      setPhase('waiting');
      setSecondsLeft(SECONDS);
      setGone([]);
      setMessage(prompt);
      return;
    }
    const remaining = ducks.length - gone.length;
    if (remaining > 0) {
      start();
      setMessage(
        remaining === 1 ? 'There’s still a duck on it.' : `There are ${remaining} ducks on it.`
      );
      return;
    }
    setPhase('over');
    setMessage(`Checked in, with ${secondsLeft} second${secondsLeft === 1 ? '' : 's'} to spare.`);
  };

  return (
    <div className={styles.desk}>
      <div className={styles.phone}>
        <p className={styles.clock}>0:{String(secondsLeft).padStart(2, '0')}</p>
        <p className={styles.lec}>
          left of your lecture<small>You’ve had all hour to check in.</small>
        </p>
        <button ref={checkIn} type="button" className={styles.btn} onClick={press}>
          {phase === 'over' ? 'Again' : 'Check in'}
        </button>
        <p className={styles.res} role="status">
          {message}
        </p>
      </div>
      <div ref={flock}>
        {ducks.map(({ left, top, faces }, index) => (
          <button
            key={`${left}-${top}`}
            type="button"
            aria-label={`Shoo duck ${index + 1}`}
            className={cn(styles.duck, gone.includes(index) && styles.gone)}
            style={
              {
                left: `${left}%`,
                top: `${top}%`,
                '--f': faces,
                '--dx': `${faces * 320}px`,
              } as CSSProperties
            }
            onClick={() => shoo(index)}
          >
            <Duck />
          </button>
        ))}
      </div>
    </div>
  );
}
