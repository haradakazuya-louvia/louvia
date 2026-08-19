"use server";

import { Resend } from "resend";
import { headers } from "next/headers";

const CONTACT_TO = "harada.kazuya@louvia.jp";
const FROM_ADDRESS =
  process.env.RESEND_FROM_EMAIL || "Louvia お問い合わせフォーム <onboarding@resend.dev>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS = {
  name: 100,
  company: 100,
  email: 200,
  type: 50,
  message: 5000,
} as const;

// 簡易レート制限（同一プロセス内のみ有効。複数インスタンスでは完全には防げない）
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10分
const RATE_LIMIT_MAX = 5; // 10分あたり5件まで

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type ContactFormState = {
  ok: boolean;
  error?: string;
};

export async function submitContactForm(
  formData: FormData
): Promise<ContactFormState> {
  // ハニーポット: bot はこの隠しフィールドまで埋めてしまう
  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot !== "") {
    return { ok: true }; // bot には成功したように見せて無視する
  }

  // 表示から一定時間内の即時送信は bot の可能性が高い
  const renderedAt = Number(formData.get("renderedAt") ?? 0);
  if (!renderedAt || Date.now() - renderedAt < 1500) {
    return { ok: false, error: "送信内容を確認できませんでした。もう一度お試しください。" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { ok: false, error: "必須項目が入力されていません。" };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "メールアドレスの形式が正しくありません。" };
  }
  if (
    name.length > MAX_LENGTHS.name ||
    company.length > MAX_LENGTHS.company ||
    email.length > MAX_LENGTHS.email ||
    type.length > MAX_LENGTHS.type ||
    message.length > MAX_LENGTHS.message
  ) {
    return { ok: false, error: "入力内容が長すぎます。" };
  }

  const ipHeader = (await headers()).get("x-forwarded-for");
  const ip = ipHeader ? ipHeader.split(",")[0].trim() : "unknown";
  if (isRateLimited(ip)) {
    return { ok: false, error: "送信回数が多すぎます。しばらくしてから再度お試しください。" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return { ok: false, error: "現在お問い合わせを受け付けられません。時間をおいて再度お試しください。" };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: CONTACT_TO,
      replyTo: email,
      subject: `【Louvia】お問い合わせ（${type || "種別未選択"}）`,
      html: `
        <p><b>お名前:</b> ${escapeHtml(name)}</p>
        <p><b>会社名・屋号:</b> ${escapeHtml(company || "未入力")}</p>
        <p><b>メールアドレス:</b> ${escapeHtml(email)}</p>
        <p><b>お問い合わせ種別:</b> ${escapeHtml(type || "未選択")}</p>
        <p><b>お問い合わせ内容:</b></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return { ok: false, error: "送信に失敗しました。時間をおいて再度お試しください。" };
    }

    return { ok: true };
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return { ok: false, error: "送信に失敗しました。時間をおいて再度お試しください。" };
  }
}
