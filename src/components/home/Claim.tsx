import { reveal } from "@/components/motion/reveal";

/**
 * 2. 事業
 * 「開発でシステムを受注する会社」と明示する（指示書 1.3）。
 * どんなシステムをつくっているかを種類で並べる。
 * 取引先名・実績の数字・料金は書かない（指示書「絶対に守ること > コピー」）。
 *
 * 旧「4. 取り組んでいる領域（Fields）」の自社プロダクト3本は、
 * 説明文が未確定（#4・#5）だったため、最後の1枚に1行でまとめた。
 */
const kinds = [
  {
    n: "01",
    title: "業務システム",
    description: "紙・Excelで回している業務のWeb化",
  },
  {
    n: "02",
    title: "AIの組み込み",
    description: "生成AI・AIエージェントの業務フローへの組み込み",
  },
  {
    n: "03",
    title: "Web・モバイルアプリ",
    description: "社内ツールから一般向けサービスまで",
  },
  {
    n: "04",
    title: "提案・検証用のデモ",
    description: "構想段階のアイデアを、触って確かめられる形に",
  },
  {
    n: "05",
    title: "クラウド環境",
    description: "AWSなどでの環境構築・運用",
  },
  {
    n: "06",
    title: "自社プロダクト",
    description: "安全書類・福祉の事務・店舗集客の領域で自社開発",
  },
];

export function Claim() {
  return (
    <section className="sec wrap" id="service">
      <div className="sec__head">
        <p className="eyebrow" {...reveal()}>
          システム開発
        </p>
        <h2 {...reveal(1)}>業務システムの受託開発</h2>
        <p className="lede" {...reveal(2)}>
          要件の整理から実装、公開後の運用まで一貫対応。
        </p>
      </div>

      <div className="fields fields--6">
        {kinds.map((kind, i) => (
          <div className="field" key={kind.n} {...reveal(i % 3)}>
            <span className="field__n">{kind.n}</span>
            <p className="field__t">{kind.title}</p>
            <p className="field__d">{kind.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
