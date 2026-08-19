"use client";

import { useEffect, useRef, useState } from "react";
import SkylineBackdrop from "@/components/SkylineBackdrop";
import { useReducedMotion } from "@/components/Reveal";

type Props = {
  /** 英字のラベル（例: ABOUT LOUVIA） */
  eyebrow: string;
  title: string;
  lead?: string;
  /** 補足のチップ（任意） */
  tags?: string[];
  /** 下端を白へなじませる。次のセクションもダークなら false */
  fadeBottom?: boolean;
};

/**
 * 下層ページ共通のダークヘッダー。
 * トップページのヒーローと同じ「slate-950 + ビル群のシルエット + ブルーのライト」の語彙を、
 * マウント時のステージングアニメーションとスクロールパララックス付きで適用する。
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  tags,
  fadeBottom = true,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [offset, setOffset] = useState(0);
  const frame = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));

    const onScroll = () => {
      if (frame.current !== null) return;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = null;
        setOffset(window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.cancelAnimationFrame(id);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const p = reduced ? 0 : Math.min(offset, 700);
  const enterClass = (extra = "") =>
    `transition-all duration-700 ease-out ${
      mounted || reduced
        ? "opacity-100 translate-y-0 blur-0"
        : "opacity-0 translate-y-6 blur-[2px]"
    } ${extra}`;

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <SkylineBackdrop variant="top" offset={p} />

      {/* 斜めのハイライト */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 -left-1/4 top-0 h-full w-[60%] bg-gradient-to-r from-transparent via-white/[0.035] to-transparent"
        style={{ transform: `skewX(-12deg) translate3d(0, ${p * -0.08}px, 0)` }}
      />

      <div
        className="relative mx-auto max-w-6xl px-6 py-20 md:py-28"
        style={{ transform: `translate3d(0, ${p * 0.12}px, 0)` }}
      >
        <div
          className={enterClass(
            "inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm",
          )}
          style={{ transitionDelay: "0ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
          <span className="text-[11px] font-bold tracking-[0.2em] text-blue-100">
            {eyebrow}
          </span>
        </div>

        <h1
          className={enterClass(
            "mt-7 text-3xl font-bold leading-[1.15] tracking-tight md:text-5xl",
          )}
          style={{ transitionDelay: "90ms" }}
        >
          {title}
        </h1>

        {lead && (
          <p
            className={enterClass(
              "mt-6 max-w-2xl text-sm leading-[1.9] text-slate-300 md:text-base",
            )}
            style={{ transitionDelay: "180ms" }}
          >
            {lead}
          </p>
        )}

        {tags && tags.length > 0 && (
          <div className="mt-9 flex flex-wrap gap-2.5">
            {tags.map((t, i) => (
              <span
                key={t}
                className={`rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-slate-200 transition-all duration-700 ease-out ${
                  mounted || reduced
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2 opacity-0"
                }`}
                style={{ transitionDelay: reduced ? "0ms" : `${300 + i * 100}ms` }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {fadeBottom && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white"
        />
      )}
    </section>
  );
}
