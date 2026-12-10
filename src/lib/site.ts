export const SITE_URL = "https://louvia.jp";
export const SITE_NAME = "Louvia";
export const SITE_DESCRIPTION =
  "Louvia（ルーヴィア）は、システム開発・SES・Webサイト制作を手がける福岡の開発会社です。代表 原田和弥が、要件定義から運用まで一貫して対応します。";

/** JSON-LD を <script> に埋め込むための安全なシリアライズ（XSS対策で < をエスケープ） */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\u003c");
}
