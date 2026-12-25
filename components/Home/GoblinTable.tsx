'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Goblin } from './art';
import styles from './Home.module.css';
import { prefersReducedMotion } from './motion';

const mid = [
  '“Before we fight, is the cave rented or owned?”',
  '“What’s the innkeeper’s surname? And his mother’s?”',
  '“We skip the castle. I’m opening a bakery.”',
];
const low = [
  '“Can I seduce the door?”',
  '“I’d like to speak to the dungeon’s manager.”',
  '“I set fire to the map. We know the way.”',
];
const high = [
  '“I adopt the dragon. His name is Kevin.”',
  '“I convince the villain to go to therapy.”',
];

export function linesFor(roll: number) {
  if (roll === 1) {
    return ['“I lick the cursed statue.”'];
  }
  if (roll === 20) {
    return ['“I end the campaign. It’s session one.”'];
  }
  if (roll < 8) {
    return low;
  }
  return roll < 15 ? mid : high;
}

export function GoblinTable({ children }: { children: ReactNode }) {
  const [{ roll, line }, setTurn] = useState({ roll: 14, line: mid[0] });
  const die = useRef<HTMLSpanElement>(null);
  const goblin = useRef<SVGSVGElement>(null);

  const rollDie = () => {
    const next = 1 + Math.floor(Math.random() * 20);
    const lines = linesFor(next);
    const fresh = lines.filter((option) => option !== line);
    const options = fresh.length > 0 ? fresh : lines;
    setTurn({ roll: next, line: options[Math.floor(Math.random() * options.length)] });

    if (prefersReducedMotion()) {
      return;
    }
    die.current?.animate?.([{ transform: 'rotate(-540deg) scale(0.4)' }, { transform: 'none' }], {
      duration: 650,
      easing: 'cubic-bezier(0.2, 0.9, 0.2, 1)',
    });
    goblin.current?.animate?.(
      [
        { transform: 'none' },
        { transform: 'translateY(-26px) rotate(2deg)' },
        { transform: 'none' },
      ],
      { duration: 480, easing: 'ease-out' }
    );
  };

  return (
    <>
      <div className={styles.copy}>
        {children}
        <button type="button" className={styles.btn} onClick={rollDie}>
          Roll a d20
        </button>
      </div>
      <div className={styles.lair}>
        <div className={styles.say} role="status">
          <span ref={die} className={styles.die}>
            <span className="sr-only">Rolled </span>
            {roll}
          </span>
          <span>{line}</span>
        </div>
        <Goblin ref={goblin} />
      </div>
    </>
  );
}
