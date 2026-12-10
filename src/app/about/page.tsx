import type { Metadata } from "next";
import Image from "next/image";
import SkylineBackdrop from "@/components/SkylineBackdrop";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SectionHeading, CornerTicks, TitleBlockCTA } from "@/components/Blueprint";

export const metadata: Metadata = {
  title: "会社紹介",
  description:
    "Louvia（ルーヴィア）の会社概要・理念と、代表取締役 原田和弥のプロフィールをご紹介します。",
  alternates: { canonical: "/about" },
};

const companyInfo = [
  { label: "会社名", value: "Louvia（ルーヴィア）" },
  { label: "代表者", value: "代表取締役　原田 和弥" },
  { label: "設立", value: "2026年" },
  { label: "事業内容", value: "システム開発、SES・技術支援、Webサイト制作" },
  { label: "所在地", value: "福岡県筑紫野市" },
];

const illustrationTint = { ["--primary-svg-color" as string]: "#2563eb" } as React.CSSProperties;

const philosophy = [
  {
    label: "MISSION",
    title: "技術で、ビジネスを前進させる。",
    description: "お客様の課題を技術の力で解決し、事業の成長に貢献します。",
  },
  {
    label: "VISION",
    title: "信頼で選ばれる、開発パートナーへ。",
    description: "一人ひとりのお客様に真摯に向き合い、長く頼られる存在を目指します。",
  },
  {
    label: "VALUE",
    title: "AIを味方に、開発を前へ。",
    description: "AIコーディングツールを積極的に取り入れ、スピードと品質を両立した開発を追求します。",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header（次のセクションもダークなので下端はフェードさせない） */}
      <PageHero
        eyebrow="ABOUT LOUVIA"
        title="会社紹介"
        lead="Louviaは、システム開発・SES・Webサイト制作を軸に、お客様一社一社の課題に真摯に向き合う開発パートナーです。"
        tags={["システム開発", "SES・技術支援", "Webサイト制作"]}
        fadeBottom={false}
      />

      {/* Philosophy */}
      <section className="relative isolate overflow-hidden bg-bp-navy text-white px-6 pt-4 pb-28">
        <SkylineBackdrop />
        <div className="relative max-w-5xl mx-auto">
          <Reveal>
            <SectionHeading
              label="PHILOSOPHY"
              title="私たちが大切にしていること"
              align="center"
              tone="paper"
            />
          </Reveal>
          <div className="mt-14" />
          <div className="grid md:grid-cols-3 gap-6">
            {philosophy.map((p, i) => (
              <Reveal key={p.label} delay={i * 120}>
                <div className="group relative h-full border border-bp-cyan/25 bg-bp-navy-panel/60 p-8 transition-colors hover:border-bp-mark">
                  <CornerTicks color="border-bp-cyan/40" />
                  <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-bp-cyan">
                    {String(i + 1).padStart(2, "0")} ／ {p.label}
                  </p>
                  <h3 className="font-display text-lg font-bold mb-3 leading-snug">{p.title}</h3>
                  <p className="text-slate-300 text-sm leading-[1.9]">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 次セクションへのなじませ */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bp-paper"
        />
      </section>

      {/* Vision */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Reveal from="left">
            <SectionHeading label="VISION" title="私たちのビジョン" />
            <p className="mt-6 mb-4 font-display text-lg font-bold leading-relaxed text-bp-ink">
              技術を通じて、お客様のビジネスをともに前進させる。
            </p>
            <p className="text-bp-ink/75 leading-[1.9] text-sm">
              Louviaは、システム開発・SES・Webサイト制作を軸に、
              お客様一社一社の課題に真摯に向き合い、最適なソリューションを提供します。
              要件定義から運用まで幅広く手がけてきた経験を活かして、
              小規模から中規模のプロジェクトまで柔軟に対応します。
            </p>
          </Reveal>
          <Reveal from="right" delay={120}>
            <div className="relative mx-auto max-w-sm">
              <div className="relative border border-bp-ink/15 bg-white/60 p-7">
                <CornerTicks />
                <Image
                  src="/illustrations/proud-coder.svg"
                  alt="開発イメージイラスト"
                  width={400}
                  height={252}
                  unoptimized
                  className="w-full h-auto"
                  style={illustrationTint}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Name origin */}
      <section className="relative isolate overflow-hidden bg-bp-navy text-white px-6 py-24">
        <SkylineBackdrop variant="center" />
        <div className="relative max-w-3xl mx-auto text-center">
          <Reveal>
            <SectionHeading
              label="OUR NAME"
              title="一歩一歩、ゆっくりと上を目指して。"
              align="center"
              tone="paper"
            />
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-8 text-sm text-slate-300 leading-[1.9]">
              急がず、着実に一段ずつ積み上げていく。その想いを込めて、Louviaと名付けました。
              その姿勢は、私たちの開発スタイルにも通じています。
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company info */}
      <section className="border-y border-bp-ink/10 bg-[#ece6d8] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <SectionHeading label="COMPANY" title="会社概要" align="center" />
          </Reveal>
          <div className="mt-12" />
          <Reveal delay={100}>
            <dl className="divide-y divide-bp-ink/10 bg-bp-paper border border-bp-ink/15 overflow-hidden">
              {companyInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex px-8 py-5 transition-colors hover:bg-white"
                >
                  <dt className="w-32 font-mono text-xs tracking-wider text-bp-ink/55 flex-shrink-0 pt-0.5">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-bp-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Representative */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <SectionHeading label="MESSAGE" title="代表メッセージ" align="center" />
          </Reveal>
          <div className="mt-14" />

          <Reveal delay={100}>
            <div className="relative border border-bp-ink/15 bg-white/60 p-8 md:p-12">
              <CornerTicks />
              <span
                aria-hidden="true"
                className="absolute left-0 top-10 h-14 w-1 bg-bp-mark"
              />
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-10 h-10 text-bp-cyan/50 mb-4">
                <path d="M9.5 8C5.9 8 3 10.9 3 14.5S5.9 21 9.5 21c.3 0 .6 0 .9-.1-.6 2.4-2.5 4.3-5 5.1l1 2c4.8-1.5 8.1-5.5 8.1-11 0-5-3.3-9-5-9zm14 0C19.9 8 17 10.9 17 14.5S19.9 21 23.5 21c.3 0 .6 0 .9-.1-.6 2.4-2.5 4.3-5 5.1l1 2c4.8-1.5 8.1-5.5 8.1-11 0-5-3.3-9-5-9z" />
              </svg>
              <p className="font-display text-lg md:text-xl font-bold text-bp-ink leading-relaxed mb-6">
                「作りたい」を、着実な一歩の積み重ねで形にしたい。
              </p>
              <p className="text-sm text-bp-ink/75 leading-[1.9] mb-8">
                システム開発の現場で、要件定義から実装・運用まで、幅広い工程に携わってきました。
                大きな組織の歯車としてではなく、一人ひとりのお客様の課題に正面から向き合い、
                技術で解決していく。そんな仕事の仕方をしたくて、Louviaを立ち上げました。
                AIコーディングツールも積極的に取り入れ、一人でも高い開発スピードと品質を維持しています。
                まだ小さな会社ですが、だからこそ小回りが利き、対応も早くできます。
                まずはお気軽にお声がけください。
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-bp-ink/15">
                <div className="flex-shrink-0 w-16 h-16 bg-bp-paper ring-1 ring-bp-ink/20 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <p className="text-base font-bold text-bp-ink">原田 和弥</p>
                  <p className="font-mono text-xs text-bp-mark">
                    代表取締役 / システムエンジニア
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <p className="text-sm text-bp-ink/75 leading-[1.9] mt-8 text-center max-w-xl mx-auto">
              国公立大学 情報学科卒業。フロントエンド・バックエンド（メインはバックエンド）を得意とし、
              業務系システムからWebサイトまで幅広く対応。要件定義から運用まで幅広い開発経験を持ち、
              PL・PMとしての案件参画も歓迎します。
            </p>
          </Reveal>
        </div>
      </section>

      <TitleBlockCTA
        title="まずはお気軽にご相談ください"
        description="システム開発・SES・Webサイト制作など、どんなことでもお問い合わせください。"
        cells={[
          { label: "PROJECT", value: "システム開発 / SES / Web制作" },
          { label: "SCALE", value: "小規模 〜 中規模 / 相談・見積り無料" },
          { label: "STATUS", value: "新規のご相談 受付中" },
        ]}
      />
    </>
  );
}
