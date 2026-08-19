import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "サービス",
  description: "Louviaのサービス一覧。システム開発・SES・Webサイト制作をご提供します。",
};

const services = [
  {
    title: "システム開発",
    subtitle: "System Development",
    description:
      "業務系システムやWebアプリケーションの企画・設計・開発・運用まで一貫して対応します。要件定義から参画できるため、お客様のビジネス課題を深く理解した上で最適なシステムを構築します。AIコーディングツールを活用し、スピードと品質を両立します。",
    points: [
      "要件定義・設計（上流工程）への参画",
      "業務系システム・社内ツール開発",
      "Webアプリケーションの設計・開発",
      "既存システムの改修・機能追加",
      "AIツールを活用した開発の効率化",
    ],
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
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-blue-950 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">サービス</h1>
        <p className="text-yellow-400 mt-3 text-sm font-medium">Services</p>
      </section>

      {/* Services */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">
          {services.map((s, i) => (
            <div key={s.title} className="flex flex-col md:flex-row gap-8">
              <div className="flex-shrink-0 text-4xl font-bold text-blue-200 md:w-16">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex-1">
                <p className="text-xs text-blue-600 font-bold mb-1">{s.subtitle}</p>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{s.title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {s.description}
                </p>
                <ul className="space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-slate-700">
                      <span className="text-blue-600 flex-shrink-0">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-400 text-blue-950 py-16 px-6 text-center">
        <h2 className="text-xl font-bold mb-4">
          ご相談・お見積りは無料です
        </h2>
        <p className="text-blue-950/80 text-sm mb-8">
          まずはどんな小さなことでもお気軽にお問い合わせください。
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
