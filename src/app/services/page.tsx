import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "サービス",
  description: "Louviaのサービス一覧。システム開発・SES・Webサイト制作をご提供します。",
};

const illustrationTint = { ["--primary-svg-color" as string]: "#2563eb" } as React.CSSProperties;

const services = [
  {
    title: "システム開発",
    subtitle: "System Development",
    description:
      "業務系システムやWebアプリケーションの企画・設計・開発・運用まで、まるごと対応します。要件定義から参画できるため、お客様のビジネス課題を深く理解した上で最適なシステムを構築します。AIコーディングツールを活用し、スピードと品質を両立します。",
    points: [
      "要件定義・設計（上流工程）への参画",
      "業務系システム・社内ツール開発",
      "Webアプリケーションの設計・開発",
      "既存システムの改修・機能追加",
      "AIツールを活用した開発の効率化",
    ],
    image: { src: "/illustrations/web-development.svg", width: 400, height: 317 },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="13" rx="1.5" />
        <path strokeLinecap="round" d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: "SES・技術支援",
    subtitle: "SES / Technical Support",
    description:
      "経験豊富なエンジニアを貴社プロジェクトへ派遣します。要件に合わせた技術力・スキルセットのエンジニアをご提案し、即戦力としてご活躍します。PL・PMとしての参画にも対応します。",
    points: [
      "エンジニアの派遣・常駐支援",
      "PL・PMとしての案件参画",
      "チームメンバーのフォロー・育成",
      "効率的な開発体制の構築",
    ],
    image: { src: "/illustrations/team-collaboration.svg", width: 400, height: 215 },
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
    subtitle: "Web Site Development",
    description:
      "コーポレートサイト・ランディングページ・採用サイトなどの制作を行います。デザインから実装・公開まで一括対応。高速でSEOに強いサイトをご提供します。",
    points: [
      "コーポレートサイト制作",
      "ランディングページ（LP）制作",
      "SEO対策・パフォーマンス最適化",
      "既存サイトからの移行対応",
    ],
    image: { src: "/illustrations/proud-coder.svg", width: 400, height: 314 },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3Z"
        />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <PageHero
        eyebrow="SERVICES"
        title="サービス"
        lead="システム開発・SES・Webサイト制作の3つを軸に、要件定義から運用まで、まるごとご支援します。"
        tags={["要件定義から運用までワンストップ", "AI活用開発", "小規模から中規模まで"]}
      />

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 md:p-10 shadow-sm transition-all hover:border-yellow-400 hover:shadow-xl hover:shadow-slate-200/60">
                {/* 左端のアクセント */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-yellow-400 transition-transform duration-500 group-hover:scale-y-100"
                />

                <div className="grid gap-10 md:grid-cols-12 md:items-center">
                  {/* テキスト */}
                  <div
                    className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <span className="text-3xl font-bold leading-none text-blue-100">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="h-10 w-10 text-blue-600">{s.icon}</span>
                    </div>

                    <p className="text-[11px] font-bold tracking-[0.2em] text-blue-600 mb-2">
                      {s.subtitle.toUpperCase()}
                    </p>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                      {s.title}
                    </h2>
                    <p className="text-slate-600 text-sm leading-[1.9] mb-7">
                      {s.description}
                    </p>

                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2.5 rounded-lg bg-gray-50 px-3.5 py-2.5 text-sm text-slate-700"
                        >
                          <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                            ✓
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* イラスト */}
                  <div
                    className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}
                  >
                    <div className="relative mx-auto max-w-[16rem] md:max-w-none">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-5 -z-10 rounded-[2rem] bg-blue-500/10 blur-2xl"
                      />
                      <Image
                        src={s.image.src}
                        alt={`${s.title}のイメージイラスト`}
                        width={s.image.width}
                        height={s.image.height}
                        unoptimized
                        className="h-auto w-full transition-transform duration-500 group-hover:-translate-y-1"
                        style={illustrationTint}
                      />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-400 text-blue-950 py-16 px-6 text-center">
        <Reveal>
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            ご相談・お見積りは無料です
          </h2>
          <p className="text-blue-950/80 text-sm mb-8">
            まずはどんな小さなことでもお気軽にお問い合わせください。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-950 text-white font-bold px-8 py-3.5 rounded-md hover:bg-blue-900 transition-colors"
          >
            お問い合わせ
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
