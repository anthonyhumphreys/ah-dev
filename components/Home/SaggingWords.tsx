'use client';

import { useEffect, useRef } from 'react';
import styles from './Home.module.css';
import { onceInView, prefersReducedMotion } from './motion';

/** Lets each word droop once it has been read. */
export function SaggingWords({ words }: { words: string[] }) {
  const container = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || prefersReducedMotion()) {
      return undefined;
    }
    return onceInView(element, 0.6, () => {
      Array.from(element.children).forEach((word, i) =>
        word.animate(
          [
            { transform: 'none' },
            { transform: `rotate(${i ? 5 : -7}deg) translateY(0.12em) skewX(-8deg)` },
          ],
          {
            duration: 1400,
            delay: 500 + i * 160,
            fill: 'forwards',
            easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)',
          }
        )
      );
    });
  }, []);

  return (
    <span ref={container}>
      {words.flatMap((word, i) => [
        i > 0 ? ' ' : '',
        <span key={word} className={styles.drip}>
          {word}
        </span>,
      ])}
    </span>
  );
}
