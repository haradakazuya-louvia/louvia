import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="text-white text-xl font-bold mb-2">Louvia</p>
            <p className="text-sm text-gray-400">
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
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Louvia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
