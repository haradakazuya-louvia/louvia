import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "システム開発",
    description:
      "業務系システムやWebアプリケーションの設計・開発。上流から下流まで一貫して対応します。",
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
  { label: "一貫対応", value: "要件定義から設計・開発・運用まで、上流から下流までワンストップで対応" },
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

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-400 via-blue-700 to-blue-950 text-white py-28 md:py-36 px-6">
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-72 h-72 bg-yellow-300/70 rounded-full blur-3xl" />
        <div className="absolute -top-40 -right-40 w-[32rem] h-[32rem] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-yellow-400 text-sm font-bold tracking-widest mb-5">
            SYSTEM DEVELOPMENT
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            技術で、ビジネスを前進させる。
          </h1>
          <p className="text-lg text-blue-50/95 mb-10 max-w-2xl mx-auto leading-relaxed">
            Louviaは、システム開発を中心に、SES・Webサイト制作を通じて
            お客様の課題を技術の力で解決します。AIを活用したスピーディーな開発が強みです。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-8 py-3 rounded-md transition-colors"
            >
              お問い合わせ
            </Link>
            <Link
              href="/services"
              className="bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-3 rounded-md border border-white/30 transition-colors"
            >
              サービスを見る
            </Link>
          </div>
        </div>
        <svg
          className="absolute bottom-0 left-0 w-full text-white"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path fill="currentColor" d="M0,32 C360,72 1080,-8 1440,32 L1440,60 L0,60 Z" />
        </svg>
      </section>

      {/* Mission */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <p className="text-blue-600 text-xs font-bold tracking-widest mb-4">
              MISSION
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-relaxed mb-5">
              開発力で、お客様の「作りたい」を形にする。
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              Louviaは、システム開発・SES・Webサイト制作を軸に、
              お客様一社一社の課題に真摯に向き合い、最適なソリューションを提供します。
              上流から下流まで一貫した開発経験を活かして、
              小規模から中規模のプロジェクトまで柔軟に対応します。
            </p>
          </div>
          <div className="order-1 md:order-2">
            <Image
              src="/illustrations/web-development.svg"
              alt="システム開発のイメージイラスト"
              width={400}
              height={317}
              unoptimized
              className="w-full max-w-sm mx-auto h-auto"
              style={illustrationTint}
            />
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest text-center mb-3">
            SERVICES
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12">
            サービス
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="group bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:border-yellow-400 hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 mb-5 text-blue-600 group-hover:text-blue-500 transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="text-blue-600 font-bold hover:underline text-sm"
            >
              詳しく見る →
            </Link>
          </div>
        </div>
      </section>

      {/* Works */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest text-center mb-3">
            WORKS
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-4">
            開発実績
          </h2>
          <p className="text-slate-600 text-sm text-center mb-12 max-w-xl mx-auto">
            様々な業界のシステム開発に参画してきました（守秘義務により詳細・企業名は伏せております）。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {works.map((w) => (
              <div
                key={w.title}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-yellow-400 transition-colors"
              >
                <p className="text-xs text-blue-600 font-bold tracking-wide mb-2">
                  {w.category}
                </p>
                <h3 className="text-base font-bold text-slate-900 mb-2">{w.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest text-center mb-3">
            STRENGTHS
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12">
            Louviaの強み
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {strengths.map((item) => (
              <div key={item.label} className="flex gap-4 p-6 bg-white rounded-xl">
                <div className="w-1 bg-yellow-400 rounded-full flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 font-medium mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-slate-800">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Driven Development */}
      <section className="py-20 px-6 bg-blue-950 text-white relative overflow-hidden">
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute top-0 right-10 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-yellow-400 text-xs font-bold tracking-widest mb-4">
            AI-DRIVEN DEVELOPMENT
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            AIを活用した、次世代の開発スタイル。
          </h2>
          <p className="text-blue-50/95 leading-relaxed max-w-2xl mx-auto">
            LouviaはAIコーディングツールを積極的に開発プロセスへ取り入れ、
            スピードと品質を両立した開発を実現します。
            変化の速い技術トレンドをいち早く取り入れ、お客様に最適な形でご提供します。
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-blue-600 text-xs font-bold tracking-widest mb-3">
              TEAM
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
              一人から、チームへ。
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              現在は代表1名での運営ですが、案件の規模やご要望に応じて、
              信頼できるフリーランスエンジニアと連携したチーム体制を組むことも可能です。
              小さくスタートし、必要な分だけ柔軟にスケールできる。
              それがLouviaの強みです。
            </p>
          </div>
          <div>
            <Image
              src="/illustrations/team-collaboration.svg"
              alt="チーム連携のイメージイラスト"
              width={400}
              height={215}
              unoptimized
              className="w-full max-w-sm mx-auto h-auto"
              style={illustrationTint}
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest text-center mb-3">
            FLOW
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-14">
            ご依頼の流れ
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                <p className="text-3xl font-bold text-blue-200 mb-3">{p.step}</p>
                <h3 className="text-base font-bold text-slate-900 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-3 -right-4 text-blue-300">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest text-center mb-3">
            FAQ
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12">
            よくあるご質問
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group bg-gray-50 rounded-xl border border-gray-100 px-6 py-4"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none font-medium text-slate-900 text-sm">
                  {f.q}
                  <span className="text-blue-600 ml-4 flex-shrink-0 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="text-slate-600 text-sm leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-400 text-blue-950 py-16 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">まずはお気軽にご相談ください</h2>
        <p className="text-blue-950/80 mb-8 text-sm">
          システム開発・SES・Webサイト制作など、どんなことでもお問い合わせください。
        </p>
        <Link
          href="/contact"
          className="bg-blue-950 text-white font-bold px-8 py-3 rounded-md hover:bg-blue-900 transition-colors"
        >
          お問い合わせ
        </Link>
      </section>
    </>
  );
}
