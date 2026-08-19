"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { submitContactForm } from "./actions";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    type: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const renderedAtRef = useRef<number>(0);

  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.set("renderedAt", String(renderedAtRef.current));

    const result = await submitContactForm(formData);
    setSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
    } else {
      setError(result.error ?? "送信に失敗しました。時間をおいて再度お試しください。");
    }
  };

  return (
    <>
      {/* Page header */}
      <section className="bg-blue-950 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">お問い合わせ</h1>
        <p className="text-yellow-400 mt-3 text-sm font-medium">Contact</p>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-6">✅</div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                お問い合わせありがとうございます
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                内容を確認の上、担当者よりご連絡いたします。
                <br />
                しばらくお待ちください。
              </p>
            </div>
          ) : (
            <>
              <Image
                src="/illustrations/schedule-meeting.svg"
                alt="お問い合わせのイメージイラスト"
                width={220}
                height={161}
                unoptimized
                priority
                className="w-full max-w-[220px] mx-auto mb-8 h-auto"
                style={{ ["--primary-svg-color" as string]: "#2563eb" } as React.CSSProperties}
              />
              <p className="text-slate-600 text-sm text-center mb-10 leading-relaxed">
                システム開発・SES・Webサイト制作に関するご相談や、
                <br />
                お見積り依頼など、お気軽にお問い合わせください。
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* ハニーポット: 人間には見えないが bot は埋めてしまう */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={100}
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
                    maxLength={100}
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
                    maxLength={200}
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
                    maxLength={5000}
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="ご相談内容をご記入ください"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <label className="flex items-start gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 flex-shrink-0 accent-blue-600"
                  />
                  <span>
                    <Link href="/privacy" target="_blank" className="text-blue-600 hover:underline">
                      プライバシーポリシー
                    </Link>
                    に同意の上、送信する
                  </span>
                </label>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-4 py-3">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting || !agreed}
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? "送信中..." : "送信する"}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
