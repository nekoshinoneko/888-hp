/**
 * サイト全体で使う定数。
 *
 * URL は .env（NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_MEDIA_URL）から読む。
 * [要確認] 未確定#2：ドメインが未決定のため、下のフォールバックは暫定値。
 * 取得が済んだら .env.local と App Hosting 側に実値を入れて、ここは触らない。
 */
export const siteConfig = {
  /** コーポレートサイト本体 */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://888.co.jp",
  /** オウンドメディア（サブドメイン。記事本文はこちらに置く） */
  mediaUrl: process.env.NEXT_PUBLIC_MEDIA_URL ?? "https://media.888.co.jp",

  name: "株式会社888",
  /** 公式X（「888紹介版」資料の会社概要に記載） */
  x: "https://x.com/888_inc",
  /** 代表 篠原 晴哉のX */
  founderX: "https://x.com/HaruyaShinohara",
  title: "株式会社888 ｜ システム開発・AI／AWS研修・技術イベント",
  description:
    "株式会社888は、大阪・関西の若手エンジニアによるシステム開発の会社です。業務システムやAIの組み込みなどの受託開発、AWS・AIの研修、学生エンジニア向けイベント DemoStage の主催を行っています。",
} as const;

/**
 * サブパス配下（GitHub Pages のレビュー用など）に置かれたときのための接頭辞。
 * 本番の App Hosting では空文字なので、実質なにもしない。
 *
 * next/link と next/router は basePath を自動で付けるが、
 * 素の <img src> や metadata の icons は付かないので、そこだけこの関数を通す。
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(publicPath: string): string {
  return `${basePath}${publicPath}`;
}

/** メディア側の記事URLを組み立てる。本体側に記事本文は置かない（canonicalはメディア側） */
export function mediaUrl(path = "/"): string {
  return new URL(path, siteConfig.mediaUrl).toString();
}

/**
 * ヘッダーのナビゲーション。
 * 実装順序2の時点ではトップページ内のアンカー。
 * 実装順序3で /service・/company などの静的ページができたら差し替える。
 */
export const navLinks = [
  { href: "#service", label: "開発" },
  { href: "#training", label: "研修" },
  { href: "#proof", label: "私たちについて" },
  { href: "#event", label: "イベント" },
] as const;

/**
 * 会社概要（フッター）。
 * 「888紹介版」資料（2026年11月）の会社概要に載っている項目だけを出す。
 * 資本金・正式な所在地は資料に無いので載せない。
 */
export const companyProfile: { label: string; value: string }[] = [
  { label: "商号", value: "株式会社888" },
  { label: "代表取締役", value: "篠原 晴哉" },
  { label: "設立", value: "2026年8月" },
  { label: "拠点", value: "大阪・関西" },
  {
    label: "事業内容",
    value: "システム開発／AI・AWS研修／技術イベントの企画運営",
  },
];
