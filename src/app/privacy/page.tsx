import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "Louviaにおける個人情報の取り扱いについて。",
};

const sections = [
  {
    title: "1. 基本方針",
    body: "Louvia（以下「当社」といいます）は、お客様からお預かりする個人情報の重要性を認識し、個人情報の保護に関する法律その他関係法令を遵守し、適切に取り扱います。",
  },
  {
    title: "2. 取得する個人情報",
    body: "当社は、お問い合わせフォームを通じて、お名前、会社名・屋号、メールアドレス、お問い合わせ内容をお預かりします。",
  },
  {
    title: "3. 利用目的",
    body: "お預かりした個人情報は、お問い合わせへの回答、ご依頼内容の確認・ご連絡のためにのみ利用し、目的外の利用は行いません。",
  },
  {
    title: "4. 第三者提供",
    body: "当社は、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。",
  },
  {
    title: "5. 業務委託・第三者サービスの利用",
    body: "当社は、お問い合わせフォームからのメール送信のために、外部のメール配信サービス（Resend, Inc.）を利用しています。同サービスの利用にあたっては、当社が適切と判断した事業者を選定し、必要な範囲で個人情報を取り扱わせています。",
  },
  {
    title: "6. 保存期間",
    body: "お預かりした個人情報は、お問い合わせ対応の目的達成に必要な期間保管し、その後は適切な方法で破棄します。",
  },
  {
    title: "7. 開示・訂正・削除等のご請求",
    body: "ご本人からの個人情報の開示・訂正・利用停止・削除等のご請求については、下記お問い合わせ窓口までご連絡ください。本人確認の上、法令に従い対応いたします。",
  },
  {
    title: "8. Cookie等について",
    body: "現在、当サイトではアクセス解析等を目的としたCookieの使用は行っておりません。今後導入する場合は、本ポリシーを改定の上、当ページにてお知らせします。",
  },
  {
    title: "9. お問い合わせ窓口",
    body: "Louvia　代表　原田 和弥\nメールアドレス：harada.kazuya@louvia.jp",
  },
  {
    title: "10. 改定",
    body: "当社は、必要に応じて本ポリシーの内容を改定することがあります。改定後のプライバシーポリシーは、当ページに掲載した時点から効力を生じるものとします。",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-blue-950 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">プライバシーポリシー</h1>
        <p className="text-yellow-400 mt-3 text-sm font-medium">Privacy Policy</p>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-10">
          <p className="text-slate-600 text-sm leading-relaxed">
            制定日：2026年8月19日
          </p>
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h2>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
