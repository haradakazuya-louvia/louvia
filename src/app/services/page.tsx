import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "サービス",
  description: "Louviaのサービス一覧。システム開発・SES・Webサイト制作をご提供します。",
};

const services = [
  {
    icon: "💻",
    title: "システム開発",
    subtitle: "System Development",
    description:
      "業務系システムやWebアプリケーションの企画・設計・開発・運用まで一貫して対応します。要件定義から参画できるため、お客様のビジネス課題を深く理解した上で最適なシステムを構築します。",
    points: [
      "要件定義・設計（上流工程）への参画",
      "業務系システム・社内ツール開発",
      "WebアプリケーションのAPI設計・開発",
      "既存システムの改修・機能追加",
    ],
    techs: ["Java", "TypeScript", "React", "Next.js", "Spring Boot"],
  },
  {
    icon: "🤝",
    title: "SES・技術支援",
    subtitle: "SES / Technical Support",
    description:
      "経験豊富なエンジニアを貴社プロジェクトへ派遣します。要件に合わせた技術力・スキルセットのエンジニアをご提案し、即戦力としてご活躍します。PM・PL経験があるため、チームマネジメントにも対応できます。",
    points: [
      "エンジニアの派遣・常駐支援",
      "PM/PL経験者による開発リード",
      "チームメンバーのフォロー・育成",
      "GitHub・JIRA・Jenkins などのツール活用",
    ],
    techs: ["JavaScript", "TypeScript", "Java", "React"],
  },
  {
    icon: "🌐",
    title: "Webサイト制作",
    subtitle: "Web Site Development",
    description:
      "コーポレートサイト・ランディングページ・採用サイトなどの制作を行います。デザインから実装・公開まで一括対応。Next.js を活用した高速・SEOに強いサイトをご提供します。",
    points: [
      "コーポレートサイト制作",
      "ランディングページ（LP）制作",
      "SEO対策・パフォーマンス最適化",
      "WordPressからの移行対応",
    ],
    techs: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-slate-800 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">サービス</h1>
        <p className="text-blue-200 mt-3 text-sm">Services</p>
      </section>

      {/* Services */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">
          {services.map((s, i) => (
            <div key={s.title} className="flex flex-col md:flex-row gap-8">
              <div className="flex-shrink-0 text-5xl md:pt-1">{s.icon}</div>
              <div className="flex-1">
                <p className="text-xs text-blue-600 font-medium mb-1">{s.subtitle}</p>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">{s.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {s.description}
                </p>
                <ul className="mb-6 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-gray-700">
                      <span className="text-blue-500 flex-shrink-0">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {s.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16 px-6 text-center border-t border-gray-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          ご相談・お見積りは無料です
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          まずはどんな小さなことでもお気軽にお問い合わせください。
        </p>
        <Link
          href="/contact"
          className="bg-blue-600 text-white font-bold px-8 py-3 rounded-md hover:bg-blue-700 transition-colors"
        >
          お問い合わせ
        </Link>
      </section>
    </>
  );
}
