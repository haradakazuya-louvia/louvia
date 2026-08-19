import Link from "next/link";

const services = [
  {
    title: "システム開発",
    description:
      "業務系システムやWebアプリケーションの設計・開発。上流から下流まで一貫して対応します。",
    icon: "💻",
  },
  {
    title: "SES・技術支援",
    description:
      "経験豊富なエンジニアを貴社へ派遣。プロジェクトに必要な技術力を柔軟にご提供します。",
    icon: "🤝",
  },
  {
    title: "Webサイト制作",
    description:
      "コーポレートサイトやランディングページの制作。デザインから開発・公開まで対応します。",
    icon: "🌐",
  },
];

const strengths = [
  { label: "対応技術", value: "JavaScript / TypeScript / Java / React / Next.js など" },
  { label: "開発スタイル", value: "上流〜下流まで一貫対応" },
  { label: "チーム規模", value: "PM経験あり・小〜中規模チームに対応" },
  { label: "ツール", value: "GitHub / JIRA / PlantUML / Jenkins など" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-800 to-blue-900 text-white py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            技術で、ビジネスを前進させる。
          </h1>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
            Louviaは、システム開発・SES・Webサイト制作を通じて、
            お客様の課題を技術の力で解決します。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="bg-blue-500 hover:bg-blue-400 text-white font-medium px-8 py-3 rounded-md transition-colors"
            >
              サービスを見る
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-3 rounded-md border border-white/30 transition-colors"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-12">
            サービス
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="text-blue-600 font-medium hover:underline text-sm"
            >
              詳しく見る →
            </Link>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 text-center mb-12">
            Louviaの強み
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {strengths.map((item) => (
              <div key={item.label} className="flex gap-4 p-6 bg-gray-50 rounded-xl">
                <div className="w-1 bg-blue-500 rounded-full flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-slate-700">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">まずはお気軽にご相談ください</h2>
        <p className="text-blue-100 mb-8 text-sm">
          システム開発・SES・Webサイト制作など、どんなことでもお問い合わせください。
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-600 font-bold px-8 py-3 rounded-md hover:bg-blue-50 transition-colors"
        >
          お問い合わせ
        </Link>
      </section>
    </>
  );
}
