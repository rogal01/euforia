"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from "react";

type Variant = "fade-up" | "fade-in" | "slide-left" | "slide-right" | "clip-up" | "scale";

const VARIANT_INITIAL: Record<Variant, React.CSSProperties> = {
  "fade-up": { opacity: 0, transform: "translateY(48px)" },
  "fade-in": { opacity: 0 },
  "slide-left": { opacity: 0, transform: "translateX(60px)" },
  "slide-right": { opacity: 0, transform: "translateX(-60px)" },
  "clip-up": { opacity: 1, clipPath: "inset(100% 0 0 0)" },
  scale: { opacity: 0, transform: "scale(0.94)" },
};

const VARIANT_DONE: Record<Variant, React.CSSProperties> = {
  "fade-up": { opacity: 1, transform: "translateY(0)" },
  "fade-in": { opacity: 1 },
  "slide-left": { opacity: 1, transform: "translateX(0)" },
  "slide-right": { opacity: 1, transform: "translateX(0)" },
  "clip-up": { opacity: 1, clipPath: "inset(0 0 0 0)" },
  scale: { opacity: 1, transform: "scale(1)" },
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "fade-up",
  duration = 1100,
  threshold = 0.15,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: Variant;
  duration?: number;
  threshold?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            if (once) obs.unobserve(e.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once]);

  const base = VARIANT_INITIAL[variant];
  const done = VARIANT_DONE[variant];
  const style: React.CSSProperties = {
    ...(visible ? done : base),
    transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, clip-path ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
    willChange: "opacity, transform, clip-path",
  };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/**
 * RevealGroup — staggers its children's reveal automatically using --i.
 * Children should be Reveal components (or simple elements; they get an index).
 */
export function RevealGroup({
  children,
  className = "",
  stagger = 120,
  startDelay = 0,
  variant = "fade-up",
  duration = 1100,
  threshold = 0.15,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  startDelay?: number;
  variant?: Variant;
  duration?: number;
  threshold?: number;
}) {
  const arr = Children.toArray(children);
  return (
    <div className={className}>
      {arr.map((child, i) => {
        const delay = startDelay + i * stagger;
        if (isValidElement(child) && child.type === Reveal) {
          return cloneElement(child as React.ReactElement<Record<string, unknown>>, {
            key: i,
            delay,
            variant,
            duration,
            threshold,
          });
        }
        return (
          <Reveal key={i} delay={delay} variant={variant} duration={duration} threshold={threshold}>
            {child}
          </Reveal>
        );
      })}
    </div>
  );
}