import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-28 px-6 text-center">
      <p className="font-mono text-bp-mark text-sm tracking-[0.3em] mb-4">404</p>
      <h1 className="font-display text-2xl md:text-3xl font-black text-bp-ink mb-6">
        ページが見つかりませんでした
      </h1>
      <p className="text-bp-ink/75 text-sm mb-10 leading-relaxed">
        お探しのページは移動または削除された可能性があります。
      </p>
      <Link
        href="/"
        className="inline-block bg-bp-navy text-white font-bold px-8 py-3 rounded-[3px] hover:bg-bp-mark hover:text-bp-navy transition-colors"
      >
        トップページへ戻る
      </Link>
    </section>
  );
}
