'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';
import { Goblin, HorseMark } from './art';
import styles from './Home.module.css';
import { onLayout } from './motion';

const bands = [
  { word: 'Mezair,', href: '#open-source' },
  { word: 'goblins &', href: '#work-gmprentice' },
  { word: 'npm install', href: '#work-mezair-registry' },
];

/** Picks the font width that makes a word span its band, then stretches whatever is left over. */
function fitWord(word: HTMLElement, bandHeight: number) {
  const width = window.innerWidth - word.offsetLeft * 2;
  const size = bandHeight * 0.84;
  const narrow = width < 1000;
  let low = 50;
  let high = 150;

  word.style.letterSpacing = narrow ? '0.012em' : '';
  word.style.fontWeight = narrow ? '760' : '';
  word.style.fontSize = `${size}px`;
  for (let i = 0; i < 9; i += 1) {
    const middle = (low + high) / 2;
    word.style.fontStretch = `${middle}%`;
    if (word.offsetWidth > width) {
      high = middle;
    } else {
      low = middle;
    }
  }
  word.style.fontStretch = `${low}%`;

  let stretchY = 1;
  if (word.offsetWidth > width) {
    const fitted = (size * width) / word.offsetWidth;
    word.style.fontSize = `${fitted}px`;
    stretchY = Math.min(1.9, (size / fitted) * 0.96);
  }
  word.style.setProperty('--sy', String(stretchY));
  word.style.setProperty(
    '--sx',
    String(Math.min(1.2, Math.max(1, width / (word.offsetWidth || width))))
  );
}

export function Poster() {
  const title = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const heading = title.current;
    if (!heading) {
      return undefined;
    }
    return onLayout(heading, () => {
      const bandHeight = heading.clientHeight / bands.length;
      heading
        .querySelectorAll<HTMLElement>('[data-word]')
        .forEach((word) => fitWord(word, bandHeight));
    });
  }, []);

  return (
    <h1 ref={title} className={cn(active !== null && styles.busy)}>
      {bands.map(({ word, href }, index) => (
        <a
          key={word}
          href={href}
          className={cn(styles.band, active === index && styles.on)}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
          onPointerLeave={() => setActive(null)}
          onFocus={(event) => event.currentTarget.matches(':focus-visible') && setActive(index)}
          onBlur={() => setActive(null)}
        >
          <span data-word className={styles.w}>
            {word}
          </span>{' '}
          {index === 0 && (
            <span className={cn(styles.peek, styles.nag)}>
              <HorseMark />
            </span>
          )}
          {index === 1 && <Goblin className={styles.peek} />}
        </a>
      ))}
    </h1>
  );
}
