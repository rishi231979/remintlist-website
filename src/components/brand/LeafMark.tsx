"use client";

import { motion, useReducedMotion } from "framer-motion";

type LeafSpec = {
  x: number;
  y: number;
  angle: number;
  scale: number;
  fill: string;
  variant: 0 | 1 | 2;
  sway: number;
  duration: number;
  delay: number;
};

/** Three hand-drawn leaf silhouettes (base at origin, tip pointing up) for organic variety. */
const LEAF_PATHS = [
  "M0,0 C-20,-10 -16,-46 -2,-70 C14,-48 18,-12 0,0 Z",
  "M0,0 C-14,-12 -18,-48 0,-72 C16,-46 20,-10 0,0 Z",
  "M0,0 C-14,-14 -10,-50 -1,-76 C11,-52 15,-16 0,0 Z",
] as const;

const LEAVES: LeafSpec[] = [
  { x: 98, y: 145, angle: -50, scale: 0.85, fill: "var(--green-light)", variant: 0, sway: 5, duration: 7, delay: 0.2 },
  { x: 95, y: 140, angle: -26, scale: 1.0, fill: "var(--green-mid)", variant: 1, sway: 4, duration: 5.5, delay: 0.6 },
  { x: 101, y: 136, angle: -6, scale: 1.1, fill: "var(--green-light)", variant: 2, sway: 3, duration: 6.5, delay: 1.0 },
  { x: 104, y: 138, angle: 14, scale: 1.0, fill: "var(--green-mid)", variant: 0, sway: 4, duration: 4.5, delay: 0.3 },
  { x: 107, y: 142, angle: 34, scale: 0.9, fill: "var(--green-light)", variant: 1, sway: 5, duration: 7.5, delay: 0.9 },
  { x: 110, y: 146, angle: 54, scale: 0.8, fill: "var(--green-mid)", variant: 2, sway: 4.5, duration: 6, delay: 1.3 },
];

export type LeafMarkProps = {
  /** Rendered width/height in px — the SVG is square. */
  size?: number;
  /** Show the soft amber circle backdrop behind the leaves. */
  withBackdrop?: boolean;
  className?: string;
};

export default function LeafMark({
  size = 48,
  withBackdrop = true,
  className,
}: LeafMarkProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {withBackdrop && <circle cx="100" cy="100" r="88" fill="var(--amber)" />}

      {LEAVES.map((leaf, i) => (
        <g
          key={i}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}
        >
          <motion.g
            style={{ transformOrigin: "0px 0px" }}
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [-leaf.sway, leaf.sway, -leaf.sway] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: leaf.duration,
                    delay: leaf.delay,
                    repeat: Infinity,
                    // --ease-organic-inout from the design system, used for
                    // all looping/ambient motion sitewide (see also Footer's
                    // blob drift and HeroBackground's position drift).
                    ease: [0.65, 0, 0.35, 1],
                  }
            }
          >
            <path
              d={LEAF_PATHS[leaf.variant]}
              fill={leaf.fill}
              stroke="var(--green-deep)"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            <path
              d="M0,0 Q-4,-35 -2,-68"
              fill="none"
              stroke="var(--green-deep)"
              strokeWidth={1}
              strokeLinecap="round"
              opacity={0.35}
            />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}
