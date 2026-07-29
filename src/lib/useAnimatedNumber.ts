import { useEffect, useRef, useState } from "react";

const TWEEN_DURATION_MS = 600;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Tweens the displayed number toward `target` via requestAnimationFrame.
 *
 * Deliberately hand-rolled rather than using framer-motion's useSpring:
 * useSpring only reacts to live source changes when given a MotionValue,
 * not a plain number, which makes it easy to end up with a spring that
 * silently never animates. This is simpler and has no such footgun.
 */
export function useAnimatedNumber(target: number, skipAnimation = false) {
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);
  const rafRef = useRef<number>();

  useEffect(() => {
    if (skipAnimation) {
      fromRef.current = target;
      setDisplay(target);
      return;
    }

    const from = fromRef.current;
    const to = target;
    if (from === to) return;

    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const t = Math.min(elapsed / TWEEN_DURATION_MS, 1);
      const value = from + (to - from) * easeOutCubic(t);
      setDisplay(value);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, skipAnimation]);

  return display;
}
