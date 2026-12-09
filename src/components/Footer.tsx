import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-bp-navy text-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="font-display text-white text-xl font-black mb-2">Louvia</p>
            <p className="text-sm text-slate-300">
              システム開発・SES・Webサイト制作
            </p>
          </div>

          <nav className="flex flex-col gap-2">
            <p className="font-mono text-bp-cyan text-[11px] tracking-[0.2em] mb-1">リンク</p>
            {[
              { label: "ホーム", href: "/" },
              { label: "会社紹介", href: "/about" },
              { label: "サービス", href: "/services" },
              { label: "お問い合わせ", href: "/contact" },
              { label: "プライバシーポリシー", href: "/privacy" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 hover:text-bp-mark transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-bp-cyan/20 mt-8 pt-6 text-center font-mono text-xs text-slate-400">
          © {new Date().getFullYear()} Louvia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
