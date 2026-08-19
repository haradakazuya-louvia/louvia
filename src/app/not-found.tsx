import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-28 px-6 text-center">
      <p className="text-blue-600 text-sm font-bold tracking-widest mb-4">404</p>
      <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
        ページが見つかりませんでした
      </h1>
      <p className="text-slate-600 text-sm mb-10 leading-relaxed">
        お探しのページは移動または削除された可能性があります。
      </p>
      <Link
        href="/"
        className="inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-md hover:bg-blue-700 transition-colors"
      >
        トップページへ戻る
      </Link>
    </section>
  );
}
