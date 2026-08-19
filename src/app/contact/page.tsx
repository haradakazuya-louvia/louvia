"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: メール送信処理（SendGrid / Resend などを後で組み込む）
    setSubmitted(true);
  };

  return (
    <>
      {/* Page header */}
      <section className="bg-slate-800 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">お問い合わせ</h1>
        <p className="text-blue-200 mt-3 text-sm">Contact</p>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-6">✅</div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                お問い合わせありがとうございます
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                内容を確認の上、担当者よりご連絡いたします。
                <br />
                しばらくお待ちください。
              </p>
            </div>
          ) : (
            <>
              <p className="text-gray-600 text-sm text-center mb-10 leading-relaxed">
                システム開発・SES・Webサイト制作に関するご相談や、
                <br />
                お見積り依頼など、お気軽にお問い合わせください。
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="山田 太郎"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    会社名・屋号
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="株式会社〇〇"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="example@example.com"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    お問い合わせ種別
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">選択してください</option>
                    <option value="system">システム開発のご依頼</option>
                    <option value="ses">SES・技術支援のご相談</option>
                    <option value="web">Webサイト制作のご依頼</option>
                    <option value="other">その他</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    お問い合わせ内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="ご相談内容をご記入ください"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition-colors"
                >
                  送信する
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
