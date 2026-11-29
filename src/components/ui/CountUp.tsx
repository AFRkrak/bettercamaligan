import { useEffect, useState } from 'react';
import { prefersReducedMotion, useInView } from '../../hooks/useInView';

/**
 * Shows `value`, and counts up to it from 0 the first time it scrolls into
 * view. The real number is shown before then, so it is never stuck at 0.
 */
export default function CountUp({
  value,
  decimals = 0,
  duration = 1200,
}: {
  value: number;
  decimals?: number;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>('0px');
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  const text = shown.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref} aria-label={value.toLocaleString('en-US')}>
      {text}
    </span>
  );
}
