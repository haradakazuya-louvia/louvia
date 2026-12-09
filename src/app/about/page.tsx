import type { Metadata } from "next";
import Image from "next/image";
import SkylineBackdrop from "@/components/SkylineBackdrop";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "会社紹介",
  description: "Louviaの会社概要・理念・代表プロフィールをご紹介します。",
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
      <section className="relative isolate overflow-hidden bg-slate-950 text-white px-6 pt-4 pb-28">
        <SkylineBackdrop />
        <div className="relative max-w-5xl mx-auto">
          <Reveal>
            <p className="text-yellow-400 text-xs font-bold tracking-[0.2em] text-center mb-4">
              PHILOSOPHY
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-14 tracking-tight">
              私たちが大切にしていること
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {philosophy.map((p, i) => (
              <Reveal key={p.label} delay={i * 120}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-colors hover:border-yellow-400/50 hover:bg-white/[0.07]">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
                    <p className="text-yellow-400 text-[11px] font-bold tracking-[0.2em]">
                      {p.label}
                    </p>
                  </div>
                  <h3 className="text-lg font-bold mb-3 leading-snug">{p.title}</h3>
                  <p className="text-slate-300 text-sm leading-[1.9]">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 次セクションへのなじませ */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white"
        />
      </section>

      {/* Vision */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Reveal from="left">
            <p className="text-blue-600 text-xs font-bold tracking-[0.2em] mb-4">VISION</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 tracking-tight">
              私たちのビジョン
            </h2>
            <p className="text-slate-800 leading-relaxed text-lg mb-4">
              技術を通じて、お客様のビジネスをともに前進させる。
            </p>
            <p className="text-slate-600 leading-[1.9] text-sm">
              Louviaは、システム開発・SES・Webサイト制作を軸に、
              お客様一社一社の課題に真摯に向き合い、最適なソリューションを提供します。
              要件定義から運用まで幅広く手がけてきた経験を活かして、
              小規模から中規模のプロジェクトまで柔軟に対応します。
            </p>
          </Reveal>
          <Reveal from="right" delay={120}>
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-[2rem] bg-blue-500/10 blur-2xl"
              />
              <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-xl shadow-slate-200/60">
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
      <section className="relative isolate overflow-hidden bg-slate-950 text-white px-6 py-24">
        <SkylineBackdrop variant="center" />
        <div className="relative max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="text-yellow-400 text-xs font-bold tracking-[0.2em] mb-4">
              OUR NAME
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-8 tracking-tight">
              一歩一歩、ゆっくりと上を目指して。
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-sm text-slate-400 leading-[1.9]">
              急がず、着実に一段ずつ積み上げていく。その想いを込めて、Louviaと名付けました。
              その姿勢は、私たちの開発スタイルにも通じています。
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company info */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <p className="text-blue-600 text-xs font-bold tracking-[0.2em] text-center mb-3">
              COMPANY
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-12 text-center tracking-tight">
              会社概要
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <dl className="divide-y divide-gray-100 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {companyInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex px-8 py-5 transition-colors hover:bg-gray-50/70"
                >
                  <dt className="w-32 text-sm font-medium text-slate-500 flex-shrink-0">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-slate-800">{item.value}</dd>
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
            <p className="text-blue-600 text-xs font-bold tracking-[0.2em] text-center mb-3">
              MESSAGE
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-14 text-center tracking-tight">
              代表メッセージ
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative rounded-2xl border border-gray-100 bg-white p-8 md:p-12 shadow-xl shadow-slate-200/50">
              <span
                aria-hidden="true"
                className="absolute left-0 top-10 h-14 w-1 rounded-r-full bg-yellow-400"
              />
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-10 h-10 text-blue-100 mb-4">
                <path d="M9.5 8C5.9 8 3 10.9 3 14.5S5.9 21 9.5 21c.3 0 .6 0 .9-.1-.6 2.4-2.5 4.3-5 5.1l1 2c4.8-1.5 8.1-5.5 8.1-11 0-5-3.3-9-5-9zm14 0C19.9 8 17 10.9 17 14.5S19.9 21 23.5 21c.3 0 .6 0 .9-.1-.6 2.4-2.5 4.3-5 5.1l1 2c4.8-1.5 8.1-5.5 8.1-11 0-5-3.3-9-5-9z" />
              </svg>
              <p className="text-lg md:text-xl font-bold text-slate-900 leading-relaxed mb-6">
                「作りたい」を、着実な一歩の積み重ねで形にしたい。
              </p>
              <p className="text-sm text-slate-600 leading-[1.9] mb-8">
                システム開発の現場で、要件定義から実装・運用まで、幅広い工程に携わってきました。
                大きな組織の歯車としてではなく、一人ひとりのお客様の課題に正面から向き合い、
                技術で解決していく。そんな仕事の仕方をしたくて、Louviaを立ち上げました。
                AIコーディングツールも積極的に取り入れ、一人でも高い開発スピードと品質を維持しています。
                まだ小さな会社ですが、だからこそ小回りが利き、対応も早くできます。
                まずはお気軽にお声がけください。
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className="flex-shrink-0 w-16 h-16 bg-blue-50 ring-1 ring-blue-100 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900">原田 和弥</p>
                  <p className="text-xs text-blue-600 font-medium">
                    代表取締役 / システムエンジニア
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <p className="text-sm text-slate-600 leading-[1.9] mt-8 text-center max-w-xl mx-auto">
              国公立大学 情報学科卒業。フロントエンド・バックエンド（メインはバックエンド）を得意とし、
              業務系システムからWebサイトまで幅広く対応。要件定義から運用まで幅広い開発経験を持ち、
              PL・PMとしての案件参画も歓迎します。
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
