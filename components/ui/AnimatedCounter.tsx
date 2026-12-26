"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({
  target,
  suffix = "",
  plain = false,
}: {
  target: number;
  suffix?: string;
  plain?: boolean;
}) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = valueRef.current;
    if (!element) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setValue(target);
      return;
    }

    let frame = 0;
    let startedAt: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedAt !== undefined) return;
        startedAt = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startedAt!) / 1200, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={valueRef}>
      {(plain ? value : value.toLocaleString()) + suffix}
    </span>
  );
}
