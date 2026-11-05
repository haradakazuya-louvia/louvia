import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "電子公告",
  description: "Louvia株式会社の電子公告（決算公告等）を掲載しています。",
  robots: { index: false, follow: false },
};

export default function PublicNoticePage() {
  return (
    <>
      <section className="bg-blue-950 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">電子公告</h1>
        <p className="text-yellow-400 mt-3 text-sm font-medium">Public Notice</p>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-10">
          <p className="text-slate-600 text-sm leading-relaxed">
            Louvia株式会社
            <br />
            代表取締役　原田 和弥
          </p>
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-3">決算公告</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              現在、掲載すべき決算公告はありません。
              決算確定後、会社法に基づき、こちらのページに掲載いたします。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
