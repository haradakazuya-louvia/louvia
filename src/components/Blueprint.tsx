import Link from "next/link";

/** ブループリント（設計図）デザインの共通パーツ */

/** セクション見出し。ラベル＋短い罫線＋タイトル */
export function SectionHeading({
  label,
  title,
  align = "left",
  tone = "ink",
  as: Tag = "h2",
}: {
  label: string;
  title: string;
  align?: "left" | "center";
  tone?: "ink" | "paper";
  as?: "h1" | "h2";
}) {
  const line = tone === "paper" ? "bg-white/30" : "bg-bp-ink/20";
  const meta = tone === "paper" ? "text-bp-cyan" : "text-bp-mark";
  const heading = tone === "paper" ? "text-white" : "text-bp-ink";
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] ${meta} ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className={`h-px w-8 ${line}`} />
        {label}
        <span className={`h-px w-8 ${line}`} />
      </div>
      <Tag
        className={`mt-4 font-display text-2xl font-black tracking-tight md:text-[2rem] ${heading}`}
      >
        {title}
      </Tag>
    </div>
  );
}

/** 図面のディテール切り出しのような四隅のトンボ */
export function CornerTicks({ color = "border-bp-ink/25" }: { color?: string }) {
  return (
    <>
      {[
        "left-2 top-2 border-l border-t",
        "right-2 top-2 border-r border-t",
        "bottom-2 left-2 border-b border-l",
        "bottom-2 right-2 border-b border-r",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute h-3 w-3 ${color} ${pos}`}
        />
      ))}
    </>
  );
}

/** 図面のタイトルブロック風CTA（ダーク背景セクション） */
export function TitleBlockCTA({
  title,
  description,
  cells,
}: {
  title: string;
  description: string;
  cells: { label: string; value: string }[];
}) {
  return (
    <section className="bg-bp-navy px-6 py-20 text-white md:px-10">
      <div className="mx-auto max-w-4xl border border-bp-cyan/30">
        <div className="grid sm:grid-cols-3">
          {cells.map((c, i) => (
            <div
              key={c.label}
              className={`border-bp-cyan/30 p-6 ${i > 0 ? "border-t sm:border-l sm:border-t-0" : ""}`}
            >
              <p className="font-mono text-[10px] tracking-widest text-bp-cyan">{c.label}</p>
              <p className="mt-2 text-sm font-medium">{c.value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start gap-5 border-t border-bp-cyan/30 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-black">{title}</h2>
            <p className="mt-2 text-sm text-slate-300">{description}</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-[3px] bg-bp-mark px-7 py-3.5 text-sm font-bold text-bp-navy transition-colors hover:bg-white"
          >
            お問い合わせ →
          </Link>
        </div>
      </div>
    </section>
  );
}
