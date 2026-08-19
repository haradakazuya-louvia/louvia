import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="text-white text-xl font-bold mb-2">Louvia</p>
            <p className="text-sm text-blue-200">
              システム開発・SES・Webサイト制作
            </p>
          </div>

          <nav className="flex flex-col gap-2">
            <p className="text-white text-sm font-medium mb-1">リンク</p>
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
                className="text-sm text-blue-200 hover:text-yellow-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-blue-900 mt-8 pt-6 text-center text-sm text-blue-300">
          © {new Date().getFullYear()} Louvia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
