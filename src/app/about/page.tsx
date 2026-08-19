import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "会社紹介",
  description: "Louviaの会社概要・理念・代表プロフィールをご紹介します。",
};

const companyInfo = [
  { label: "会社名", value: "Louvia（ルーヴィア）" },
  { label: "設立", value: "2026年" },
  { label: "事業内容", value: "システム開発、SES・技術支援、Webサイト制作" },
  { label: "所在地", value: "日本" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-slate-800 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">会社紹介</h1>
        <p className="text-blue-200 mt-3 text-sm">About Louvia</p>
      </section>

      {/* Vision */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">私たちのビジョン</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            技術を通じて、お客様のビジネスをともに前進させる。
          </p>
          <p className="text-gray-500 leading-relaxed mt-4">
            Louviaは、システム開発・SES・Webサイト制作を軸に、
            お客様一社一社の課題に真摯に向き合い、最適なソリューションを提供します。
            上流から下流まで一貫した開発経験と、幅広い技術スタックを活かして、
            小規模から中規模のプロジェクトまで柔軟に対応します。
          </p>
        </div>
      </section>

      {/* Company info */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 mb-10 text-center">会社概要</h2>
          <dl className="divide-y divide-gray-200 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {companyInfo.map((item) => (
              <div key={item.label} className="flex px-8 py-5">
                <dt className="w-32 text-sm font-medium text-gray-500 flex-shrink-0">
                  {item.label}
                </dt>
                <dd className="text-sm text-slate-700">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Representative */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-800 mb-10 text-center">代表紹介</h2>
          <div className="bg-gray-50 rounded-xl p-8 md:p-10">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-shrink-0 w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center text-3xl">
                👤
              </div>
              <div>
                <p className="text-xl font-bold text-slate-800 mb-1">原田 和弥</p>
                <p className="text-sm text-blue-600 mb-4">代表 / システムエンジニア</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  国公立大学 情報学科卒業。フロントエンド・バックエンド（メインはバックエンド）を得意とし、
                  業務系システムからWebサイトまで幅広く対応。
                  7名規模のPL経験があり、上流から下流まで一貫した開発経験を持つ。
                </p>
                <div className="flex flex-wrap gap-2">
                  {["JavaScript", "TypeScript", "Java", "React", "Next.js"].map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
