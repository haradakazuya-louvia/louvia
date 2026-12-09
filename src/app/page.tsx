import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";

const services = [
  {
    title: "システム開発",
    description:
      "業務系システムやWebアプリケーションの設計・開発。要件定義からリリース後の運用まで、まるごとお任せいただけます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="13" rx="1.5" />
        <path strokeLinecap="round" d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: "SES・技術支援",
    description:
      "経験豊富なエンジニアを貴社へ派遣。プロジェクトに必要な技術力を柔軟にご提供します。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="9" cy="8" r="3" />
        <path strokeLinecap="round" d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path strokeLinecap="round" d="M16 4.5a3 3 0 0 1 0 6.9M21 20c0-2.8-2-5.1-4.7-5.8" />
      </svg>
    ),
  },
  {
    title: "Webサイト制作",
    description:
      "コーポレートサイトやランディングページの制作。デザインから開発・公開まで対応します。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3Z" />
      </svg>
    ),
  },
];

const works = [
  { category: "教育", title: "学校管理システム", description: "学校向けの校務・運用管理システムの開発に参画。" },
  { category: "モビリティ", title: "駐輪場管理アプリ", description: "駐輪場の運用・管理を効率化するアプリケーションを開発。" },
  { category: "自動車", title: "車載アプリケーション", description: "大手自動車メーカーの車両で使用するアプリの開発に参画。" },
  { category: "医療・介護", title: "介護・医療特化の勤怠システム", description: "施設・居宅・訪問など、多様な勤務形態に対応した勤怠管理システムを開発。" },
  { category: "ビジネスツール", title: "名刺管理システム", description: "名刺情報を一元管理・活用できるシステムの開発に参画。" },
  { category: "教育", title: "幼稚園向けシステム", description: "幼稚園の業務で使用するシステムの開発に参画。" },
];

const strengths = [
  { label: "まるごと対応", value: "要件定義から設計・開発・運用まで、ひとつの窓口でお任せいただけます" },
  { label: "柔軟な体制", value: "小規模から中規模のプロジェクトまで、必要な体制で柔軟にご支援" },
  { label: "PL・PM案件", value: "プロジェクトリーダー・マネージャーとしての参画も歓迎します" },
  { label: "AI活用開発", value: "AIコーディングツールを積極的に活用し、開発スピードと品質を両立" },
  { label: "スピード感", value: "小回りの利く体制だからこそ、意思決定から着手までがスピーディー" },
];

const faqs = [
  {
    q: "個人・小規模の依頼でも対応可能ですか？",
    a: "はい、規模の大小を問わずご相談を承っています。まずはお気軽にお問い合わせください。",
  },
  {
    q: "リモートでの対応は可能ですか？",
    a: "可能です。全国どこからでもオンラインでのヒアリング・打ち合わせに対応しています。",
  },
  {
    q: "急ぎの案件や短納期の相談は可能ですか？",
    a: "内容次第で対応可能です。まずはご希望の納期と概要をお聞かせください。",
  },
  {
    q: "契約形態はどのようになりますか？",
    a: "業務委託（準委任・請負）でのご契約が中心です。案件内容に応じて最適な形態をご提案します。",
  },
];

const process = [
  { step: "01", title: "お問い合わせ", description: "フォームより、ご要件やお困りごとをお聞かせください。" },
  { step: "02", title: "ヒアリング・ご提案", description: "課題を整理し、最適な体制・進め方をご提案します。" },
  { step: "03", title: "開発・支援", description: "設計から実装まで、進捗を共有しながら進めます。" },
  { step: "04", title: "納品・運用サポート", description: "納品後も、運用・改善のご相談に対応します。" },
];

const illustrationTint = { ["--primary-svg-color" as string]: "#2563eb" } as React.CSSProperties;

/** セクション見出し。ラベル＋短い罫線＋タイトル */
function SectionHeading({
  label,
  title,
  align = "left",
  tone = "ink",
}: {
  label: string;
  title: string;
  align?: "left" | "center";
  tone?: "ink" | "paper";
}) {
  const line = tone === "paper" ? "bg-white/30" : "bg-bp-ink/20";
  const meta = tone === "paper" ? "text-bp-cyan" : "text-bp-mark";
  const heading = tone === "paper" ? "text-white" : "text-bp-ink";
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] ${meta} ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className={`h-px w-8 ${line}`} />
        {label}
        <span className={`h-px w-8 ${line}`} />
      </div>
      <h2
        className={`mt-4 font-display text-2xl font-black tracking-tight md:text-[2rem] ${heading}`}
      >
        {title}
      </h2>
    </div>
  );
}

/** 図面のディテール切り出しのような四隅のトンボ */
function CornerTicks({ color = "border-bp-ink/25" }: { color?: string }) {
  return (
    <>
      {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"].map(
        (pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute h-3 w-3 ${color} ${pos}`}
          />
        ),
      )}
    </>
  );
}

export default function Home() {
  return (
    <div className="bg-bp-paper text-bp-ink">
      {/* Hero */}
      <Hero />

      {/* Mission */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <SectionHeading
              label="MISSION"
              title="開発力で、お客様の「作りたい」を形にする。"
            />
            <p className="mt-6 text-sm leading-[1.95] text-bp-ink/75">
              Louviaは、システム開発・SES・Webサイト制作を軸に、
              お客様一社一社の課題に真摯に向き合い、最適なソリューションを提供します。
              要件定義から設計・開発・運用まで地続きで担い、
              小規模から中規模のプロジェクトまで柔軟に対応します。
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative border border-bp-ink/15 bg-white/60 p-8">
              <CornerTicks />
              <Image
                src="/illustrations/web-development.svg"
                alt="システム開発のイメージイラスト"
                width={400}
                height={317}
                unoptimized
                className="mx-auto h-auto w-full max-w-sm"
                style={illustrationTint}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-bp-ink/10 bg-[#ece6d8] px-6 py-24 md:px-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeading label="SERVICES" title="サービス" align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative border border-bp-ink/15 bg-bp-paper p-8 transition-colors hover:border-bp-mark"
              >
                <CornerTicks />
                <div className="h-10 w-10 text-bp-cyan transition-colors group-hover:text-bp-mark">
                  {s.icon}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-bp-ink">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bp-ink/70">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="font-mono text-xs tracking-widest text-bp-mark underline-offset-4 hover:underline"
            >
              詳しく見る →
            </Link>
          </div>
        </div>
      </section>

      {/* Works — 図面のディテール切り出し */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeading label="WORKS" title="開発実績" align="center" />
          <p className="mx-auto mt-4 max-w-xl text-center text-sm text-bp-ink/65">
            様々な業界のシステム開発に参画してきました（守秘義務により詳細・企業名は伏せております）。
          </p>
          <div className="mt-14 grid gap-px overflow-hidden border border-bp-ink/15 bg-bp-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((w) => (
              <div
                key={w.title}
                className="relative bg-bp-paper p-7 transition-colors hover:bg-white"
              >
                <span className="font-mono text-[11px] tracking-widest text-bp-cyan">
                  {w.category}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-bp-ink">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bp-ink/70">
                  {w.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="border-y border-bp-ink/10 bg-[#ece6d8] px-6 py-24 md:px-10">
        <div className="mx-auto max-w-4xl">
          <SectionHeading label="STRENGTHS" title="Louviaの強み" align="center" />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {strengths.map((item) => (
              <div
                key={item.label}
                className="flex gap-4 border border-bp-ink/15 bg-bp-paper p-6"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-3 w-3 flex-shrink-0 border-l-2 border-t-2 border-bp-mark"
                />
                <div>
                  <p className="font-mono text-[11px] tracking-widest text-bp-ink/50">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-bp-ink/90">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Driven Development */}
      <section className="relative overflow-hidden bg-bp-navy px-6 py-24 text-white md:px-10">
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-bp-cyan/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <SectionHeading
            label="AI-DRIVEN DEVELOPMENT"
            title="AIを活用した、次世代の開発スタイル。"
            align="center"
            tone="paper"
          />
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-slate-300/95">
            LouviaはAIコーディングツールを積極的に開発プロセスへ取り入れ、
            スピードと品質を両立した開発を実現します。
            変化の速い技術トレンドをいち早く取り入れ、お客様に最適な形でご提供します。
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHeading
              label="TEAM"
              title="必要な分だけ、チームを組む。"
            />
            <p className="mt-6 text-sm leading-[1.95] text-bp-ink/75">
              案件の規模やご要望に応じて、信頼できるエンジニアと連携したチーム体制を編成します。
              小さく始めて、必要な分だけスケールする。
              固定費を抱え込まず、プロジェクトごとに最適な布陣を組めることがLouviaの強みです。
            </p>
          </div>
          <div>
            <div className="relative border border-bp-ink/15 bg-white/60 p-8">
              <CornerTicks />
              <Image
                src="/illustrations/team-collaboration.svg"
                alt="チーム連携のイメージイラスト"
                width={400}
                height={215}
                unoptimized
                className="mx-auto h-auto w-full max-w-sm"
                style={illustrationTint}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process — 工程の寸法線 */}
      <section className="border-y border-bp-ink/10 bg-[#ece6d8] px-6 py-24 md:px-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading label="FLOW" title="ご依頼の流れ" align="center" />
          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="relative border-t-2 border-bp-cyan/50 pt-5">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-2 w-0.5 bg-bp-cyan"
                />
                <p className="font-mono text-2xl font-medium text-bp-mark">{p.step}</p>
                <h3 className="mt-2 font-display text-base font-bold text-bp-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bp-ink/70">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading label="FAQ" title="よくあるご質問" align="center" />
          <div className="mt-12 flex flex-col gap-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group border border-bp-ink/15 bg-bp-paper px-6 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 font-medium text-bp-ink">
                  <span className="font-mono text-sm text-bp-cyan">Q</span>
                  <span className="flex-1 text-sm">{f.q}</span>
                  <span className="flex-shrink-0 font-mono text-bp-mark transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 pl-7 text-sm leading-relaxed text-bp-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — 図面のタイトルブロック */}
      <section className="bg-bp-navy px-6 py-20 text-white md:px-10">
        <div className="mx-auto max-w-4xl border border-bp-cyan/30">
          <div className="grid sm:grid-cols-3">
            <div className="border-bp-cyan/30 p-6 sm:border-r">
              <p className="font-mono text-[10px] tracking-widest text-bp-cyan">PROJECT</p>
              <p className="mt-2 text-sm font-medium">システム開発 / SES / Web制作</p>
            </div>
            <div className="border-t border-bp-cyan/30 p-6 sm:border-l-0 sm:border-t-0 sm:border-r">
              <p className="font-mono text-[10px] tracking-widest text-bp-cyan">SCALE</p>
              <p className="mt-2 text-sm font-medium">小規模 〜 中規模 / 相談・見積り無料</p>
            </div>
            <div className="border-t border-bp-cyan/30 p-6 sm:border-t-0">
              <p className="font-mono text-[10px] tracking-widest text-bp-cyan">STATUS</p>
              <p className="mt-2 text-sm font-medium">新規のご相談 受付中</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-5 border-t border-bp-cyan/30 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-black">
                まずはお気軽にご相談ください
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                システム開発・SES・Webサイト制作など、どんなことでもお問い合わせください。
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-[3px] bg-bp-mark px-7 py-3.5 text-sm font-bold text-bp-navy transition-colors hover:bg-white"
            >
              お問い合わせ →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
