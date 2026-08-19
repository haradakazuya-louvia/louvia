"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/** OSの「視差効果を減らす」設定を購読する（Hero.tsx と同じ手法） */
export function useReducedMotion() {
  const subscribe = useCallback((onChange: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

type Props = {
  children: React.ReactNode;
  /** 表示開始までの遅延(ms)。順次表示に使う */
  delay?: number;
  className?: string;
  /** スライドイン方向 */
  from?: "bottom" | "left" | "right";
};

const hiddenTransform = {
  bottom: "translate-y-8",
  left: "-translate-x-8",
  right: "translate-x-8",
} as const;

/**
 * スクロールで画面に入ったらフェード + スライドインする汎用ラッパー。
 * IntersectionObserver を使い、一度表示したら監視を解除する。
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  from = "bottom",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visible = shown || reduced;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 translate-x-0 translate-y-0 blur-0"
          : `opacity-0 blur-[2px] ${hiddenTransform[from]}`
      } ${className}`}
      style={{ transitionDelay: reduced ? "0ms" : `${delay}ms` }}
    >
      {children}
    </div>
  );
}
