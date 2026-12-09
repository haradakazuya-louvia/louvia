"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import SkylineBackdrop from "@/components/SkylineBackdrop";

// イラストは unDraw（商用利用可・クレジット表記不要）。ブランドカラーに着色して使用
const illustrationTint = {
  ["--primary-svg-color" as string]: "#2563eb",
} as React.CSSProperties;

// 図面の注記のように、提供範囲を工程として並べる
const scope = ["要件定義", "設計・開発", "運用・改善"];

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
  const shown = mounted || reduced;
  const enter = (delay: number) => ({ transitionDelay: `${delay}ms` });
  const enterClass = (extra = "") =>
    `transition-all duration-700 ease-out ${
      shown ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[2px]"
    } ${extra}`;

  return (
    <section className="relative isolate overflow-hidden bg-bp-navy text-white">
      {/* 背景: ビル群のシルエット + 光のレイヤー */}
      <SkylineBackdrop variant="top" offset={p} />

      {/* 図面枠：外周のトンボ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 -z-10 hidden border border-bp-cyan/15 md:block"
      >
        {["-left-px -top-px border-l-2 border-t-2", "-right-px -top-px border-r-2 border-t-2", "-bottom-px -left-px border-b-2 border-l-2", "-bottom-px -right-px border-b-2 border-r-2"].map(
          (pos) => (
            <span key={pos} className={`absolute h-4 w-4 border-bp-cyan/50 ${pos}`} />
          ),
        )}
      </div>

      <div
        className="relative mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32"
        style={{
          transform: `translate3d(0, ${p * 0.12}px, 0)`,
          opacity: reduced ? 1 : Math.max(0, 1 - offset / 950),
        }}
      >
        <div className="grid items-center gap-14 md:grid-cols-12">
          {/* コピー */}
          <div className="md:col-span-7">
            <h1
              className={enterClass(
                "font-display text-[1.7rem] font-black leading-[1.2] tracking-tight min-[400px]:text-[2rem] sm:text-[2.6rem] md:text-[3rem]",
              )}
              style={enter(0)}
            >
              技術で、
              <br />
              <span className="whitespace-nowrap">
              ビジネスを
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">前進</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 -z-0 h-3 origin-left rounded-[1px] bg-bp-mark/85 transition-transform duration-700 ease-out md:bottom-2 md:h-4 ${
                    shown ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{ transitionDelay: "520ms" }}
                />
              </span>
              させる。
              </span>
            </h1>

            <p
              className={enterClass("mt-7 max-w-xl text-base leading-[1.9] text-slate-200/90 md:text-lg")}
              style={enter(160)}
            >
              Louviaは、システム開発を中心に、SES・Webサイト制作を通じて
              お客様の課題を技術の力で解決します。AIを活用したスピーディーな開発が強みです。
            </p>

            {/* 提供範囲を工程の目盛りとして表示 */}
            <div
              className={enterClass("mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-slate-300")}
              style={enter(230)}
            >
              {scope.map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  <span className="text-bp-cyan">{`0${i + 1}`}</span>
                  <span className="h-3 w-px bg-bp-cyan/40" />
                  {s}
                </span>
              ))}
            </div>

            <div
              className={enterClass("mt-10 flex flex-col gap-3 sm:flex-row sm:items-center")}
              style={enter(300)}
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-[3px] bg-bp-mark px-7 py-3.5 text-sm font-bold text-bp-navy transition-colors hover:bg-white"
              >
                サービスを見る
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-[3px] border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-bp-cyan hover:bg-white/5"
              >
                Louviaについて
              </Link>
            </div>

            <p
              className={enterClass("mt-7 text-sm text-slate-300")}
              style={enter(370)}
            >
              ご相談・お見積りは無料です。
              <Link
                href="/contact"
                className="ml-1.5 font-semibold text-white underline decoration-bp-mark decoration-2 underline-offset-4 transition-colors hover:text-bp-mark"
              >
                お問い合わせはこちら →
              </Link>
            </p>
          </div>

          {/* ビジュアル：仕様図として組んだイラストカード */}
          <div
            className={enterClass("md:col-span-5")}
            style={{
              ...enter(430),
              ...(reduced
                ? {}
                : { transform: `translate3d(0, ${mounted ? p * -0.06 : 24}px, 0)` }),
            }}
          >
            <div className="relative mx-auto max-w-sm md:max-w-none">
              {/* 寸法線（カード上端） */}
              <div
                aria-hidden="true"
                className="mb-2 hidden items-center gap-2 font-mono text-[10px] text-bp-cyan/80 sm:flex"
              >
                <span className="h-2 w-px bg-bp-cyan/60" />
                <span className="h-px flex-1 bg-bp-cyan/40" />
                <span>SCOPE</span>
                <span className="h-px flex-1 bg-bp-cyan/40" />
                <span className="h-2 w-px bg-bp-cyan/60" />
              </div>

              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-[2rem] bg-bp-cyan/20 blur-3xl"
              />

              {/* イラストカード（図面用紙） */}
              <div className="relative border border-bp-cyan/25 bg-bp-paper p-7 shadow-2xl shadow-black/40">
                {/* 四隅のトンボ */}
                {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"].map(
                  (pos) => (
                    <span
                      key={pos}
                      aria-hidden="true"
                      className={`absolute h-3 w-3 border-bp-ink/30 ${pos}`}
                    />
                  ),
                )}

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
                <div className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 border-t border-bp-ink/15 pt-5 font-mono text-[11px] text-bp-ink/70">
                  {scope.map((h, i) => (
                    <span
                      key={h}
                      className={`transition-all duration-700 ease-out ${
                        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                      }`}
                      style={{ transitionDelay: `${520 + i * 110}ms` }}
                    >
                      — {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* 引き出し線 + 注記（図面のコールアウト） */}
              <div
                className={`mt-3 flex items-start gap-3 transition-all duration-700 ease-out ${
                  shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
                style={{ transitionDelay: "760ms" }}
              >
                <svg
                  width="26"
                  height="34"
                  viewBox="0 0 26 34"
                  fill="none"
                  aria-hidden="true"
                  className="mt-0.5 flex-shrink-0"
                >
                  <path
                    d="M1 0 V22 H25"
                    stroke="var(--bp-cyan)"
                    strokeWidth="1"
                    strokeDasharray="60"
                    strokeDashoffset={shown && !reduced ? 60 : 0}
                    style={
                      shown && !reduced
                        ? { animation: "bp-draw 0.7s ease-out 0.8s forwards" }
                        : undefined
                    }
                  />
                  <circle cx="25" cy="22" r="2" fill="var(--bp-mark)" />
                </svg>
                <p className="font-mono text-[11px] leading-relaxed text-slate-300">
                  <span className="text-bp-cyan">NOTE</span> ／
                  要件定義から運用まで、一本の線でつなぐ。
                </p>
              </div>

              {/* 図番タグ */}
              <div
                className={`absolute -right-3 -top-3 hidden border border-bp-cyan/40 bg-bp-navy-panel px-3 py-1.5 font-mono text-[10px] tracking-wider text-bp-cyan shadow-xl transition-all duration-700 ease-out sm:block ${
                  shown ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: "840ms" }}
              >
                AI-DRIVEN
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 次セクションへのなじませ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-bp-paper"
      />
    </section>
  );
}
