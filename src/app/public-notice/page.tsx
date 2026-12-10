import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "電子公告",
  description: "Louvia株式会社の電子公告（決算公告等）を掲載しています。",
  alternates: { canonical: "/public-notice" },
  robots: { index: false, follow: false },
};

export default function PublicNoticePage() {
  return (
    <>
      <PageHero eyebrow="PUBLIC NOTICE" title="電子公告" />

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-10">
          <p className="text-bp-ink/75 text-sm leading-[1.9]">
            Louvia株式会社
            <br />
            代表取締役　原田 和弥
          </p>
          <div>
            <h2 className="font-display text-lg font-bold text-bp-ink mb-3 border-l-2 border-bp-mark pl-3">決算公告</h2>
            <p className="text-bp-ink/75 text-sm leading-[1.9]">
              現在、掲載すべき決算公告はありません。
              決算確定後、会社法に基づき、こちらのページに掲載いたします。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
