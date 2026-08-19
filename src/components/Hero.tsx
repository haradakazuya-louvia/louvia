"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import SkylineBackdrop from "@/components/SkylineBackdrop";

// イラストは unDraw（商用利用可・クレジット表記不要）。ブランドカラーに着色して使用
const illustrationTint = {
  ["--primary-svg-color" as string]: "#2563eb",
} as React.CSSProperties;

const highlights = ["要件定義", "設計・開発", "運用・改善"];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [offset, setOffset] = useState(0);
  const frame = useRef<number | null>(null);

  // OSの「視差効果を減らす」設定を尊重する
  const subscribeReduced = useCallback((onChange: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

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

  // パララックス量（reduced motion 時は 0）
  const p = reduced ? 0 : Math.min(offset, 900);
  const enter = (delay: number) => ({
    transitionDelay: `${delay}ms`,
  });
  const enterClass = (extra = "") =>
    `transition-all duration-700 ease-out ${
      mounted || reduced
        ? "opacity-100 translate-y-0 blur-0"
        : "opacity-0 translate-y-6 blur-[2px]"
    } ${extra}`;

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      {/* 背景: ビル群のシルエット + 光のレイヤー */}
      <SkylineBackdrop variant="top" offset={p} />

      {/* 斜めのハイライト */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 -left-1/4 top-0 h-full w-[60%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.035] to-transparent"
        style={{ transform: `skewX(-12deg) translate3d(0, ${p * -0.08}px, 0)` }}
      />

      <div
        className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
        style={{
          transform: `translate3d(0, ${p * 0.12}px, 0)`,
          opacity: reduced ? 1 : Math.max(0, 1 - offset / 950),
        }}
      >
        <div className="grid items-center gap-14 md:grid-cols-12">
          {/* コピー */}
          <div className="md:col-span-7">
            <h1
              className={enterClass("text-4xl font-bold leading-[1.15] tracking-tight md:text-6xl")}
              style={enter(0)}
            >
              技術で、
              <br className="hidden sm:block" />
              ビジネスを
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">前進</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 -z-0 h-3 origin-left rounded-sm bg-yellow-400/80 transition-transform duration-700 ease-out md:bottom-2 md:h-4 ${
                    mounted || reduced ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{ transitionDelay: "530ms" }}
                />
              </span>
              させる。
            </h1>

            <p
              className={enterClass("mt-7 max-w-xl text-base leading-[1.9] text-slate-200 md:text-lg")}
              style={enter(90)}
            >
              Louviaは、システム開発を中心に、SES・Webサイト制作を通じて
              お客様の課題を技術の力で解決します。AIを活用したスピーディーな開発が強みです。
            </p>

            <div
              className={enterClass("mt-10 flex flex-col gap-3 sm:flex-row sm:items-center")}
              style={enter(180)}
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:bg-yellow-400"
              >
                サービスを見る
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
              >
                Louviaについて
              </Link>
            </div>

            <p
              className={enterClass("mt-7 text-sm text-slate-400")}
              style={enter(270)}
            >
              ご相談・お見積りは無料です。
              <Link
                href="/contact"
                className="ml-1.5 font-medium text-yellow-400 underline-offset-4 hover:underline"
              >
                お問い合わせはこちら →
              </Link>
            </p>
          </div>

          {/* ビジュアル */}
          <div
            className={enterClass("md:col-span-5")}
            style={{
              ...enter(330),
              ...(reduced
                ? {}
                : { transform: `translate3d(0, ${mounted ? p * -0.06 : 24}px, 0)` }),
            }}
          >
            <div className="relative mx-auto max-w-sm md:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-[2rem] bg-blue-500/25 blur-3xl"
              />

              {/* イラストカード */}
              <div className="rounded-2xl border border-white/15 bg-white p-7 shadow-2xl shadow-blue-950/40">
                <Image
                  src="/illustrations/proud-coder.svg"
                  alt="開発するエンジニアのイラスト"
                  width={420}
                  height={330}
                  priority
                  unoptimized
                  className="mx-auto h-auto w-full"
                  style={illustrationTint}
                />
                <div className="mt-6 flex flex-wrap justify-center gap-2 border-t border-gray-100 pt-5">
                  {highlights.map((h, i) => (
                    <span
                      key={h}
                      className={`rounded-full bg-gray-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-700 ease-out ${
                        mounted || reduced
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      }`}
                      style={{ transitionDelay: `${530 + i * 110}ms` }}
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* フローティングバッジ */}
              <div
                className={`absolute -left-4 bottom-16 hidden items-center gap-2.5 rounded-xl border border-white/15 bg-slate-900/85 px-4 py-3 shadow-xl backdrop-blur-md transition-all duration-700 ease-out sm:flex ${
                  mounted || reduced
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0"
                }`}
                style={{ transitionDelay: "730ms" }}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-slate-900">
                  AI
                </span>
                <span className="text-xs font-medium text-white">
                  AI活用で、開発をより速く
                </span>
              </div>

              <div
                className={`absolute -right-3 -top-4 hidden rounded-xl border border-white/15 bg-blue-600 px-4 py-2.5 shadow-xl transition-all duration-700 ease-out sm:block ${
                  mounted || reduced
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: "850ms" }}
              >
                <span className="text-xs font-bold tracking-wide text-white">
                  上流から下流まで一貫対応
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 次セクションへのなじませ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white"
      />
    </section>
  );
}
