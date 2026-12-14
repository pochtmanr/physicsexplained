"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ask-promo-card.module.css";

const TYPE_MS = 55;
const HOLD_MS = 2600;

/**
 * Sample questions, typed one after another. Decorative. It runs only while
 * on screen; with reduced motion the first question stays put.
 */
export function AskTyping({ questions }: { questions: readonly string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  // Starts on the first question in full, as the server draws it.
  const [at, setAt] = useState({ index: 0, length: questions[0]?.length ?? 0 });

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? false));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const question = questions[at.index] ?? "";
  const done = at.length >= question.length;

  useEffect(() => {
    if (!inView || questions.length < 2) return;
    const timer = setTimeout(
      () =>
        setAt((p) =>
          done ? { index: (p.index + 1) % questions.length, length: 0 } : { ...p, length: p.length + 1 },
        ),
      done ? HOLD_MS : TYPE_MS,
    );
    return () => clearTimeout(timer);
  }, [inView, at, done, questions.length]);

  return (
    <span ref={ref} aria-hidden="true" className={styles.typing}>
      {question.slice(0, at.length)}
      <span className={styles.caret} />
    </span>
  );
}
