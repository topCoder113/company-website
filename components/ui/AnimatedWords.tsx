"use client";

import { Fragment, useEffect, useRef, useState } from "react";

export default function AnimatedWords({
  text,
  accentWords = 3,
  className = "",
}: {
  text: string;
  accentWords?: number;
  className?: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const lines = text.split(/\r?\n/).map((line) => line.split(/\s+/).filter(Boolean));
  const wordOffsets = lines.reduce<number[]>((offsets, line, index) => {
    offsets.push(index === 0 ? 0 : offsets[index - 1] + lines[index - 1].length);
    return offsets;
  }, []);
  const wordCount = lines.reduce((count, line) => count + line.length, 0);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <h1
      ref={headingRef}
      className={`animate-words${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{ color: "var(--navy)" }}
    >
      {lines.map((line, lineIndex) => (
        <Fragment key={`line-${lineIndex}`}>
          {lineIndex > 0 && <br />}
          {line.map((word, index) => {
            const wordIndex = wordOffsets[lineIndex] + index;

            return (
              <Fragment key={`${wordIndex}-${word}`}>
                {index > 0 ? " " : ""}
                <span
                  className={`word${wordIndex >= wordCount - accentWords ? " text-gradient" : ""}`}
                  style={{ transitionDelay: `${wordIndex * 70}ms` }}
                >
                  {word}
                </span>
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </h1>
  );
}
