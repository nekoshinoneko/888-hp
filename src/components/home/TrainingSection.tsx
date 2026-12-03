import { reveal } from "@/components/motion/reveal";

/**
 * 研修事業（AWS・AI）。
 *
 * やっていることと、有資格者が担当することだけを書く。
 * カリキュラムの詳細・時間数・金額・助成金の話はここに載せない（代表の指示）。
 */
const points = [
  {
    n: "AWS",
    title: "AWS構築研修",
    description:
      "ネットワーク、サーバー、ストレージ、権限、監視。小さなシステムを実際に構築しながら習得。",
  },
  {
    n: "AI",
    title: "AI活用研修",
    description:
      "生成AI・AIエージェントの仕組みと、自社業務への活かし方。",
  },
  {
    n: "講師",
    title: "有資格者によるサポート",
    description:
      "AWS認定資格を持つエンジニアが講師を担当。受講中の疑問から、社内での活用開始まで支援。",
  },
];

export function TrainingSection() {
  return (
    <section className="sec wrap" id="training">
      <div className="sec__head">
        <p className="eyebrow" {...reveal()}>
          研修
        </p>
        <h2 {...reveal(1)}>AWS・AI研修</h2>
        <p className="lede" {...reveal(2)}>
          システム・AIの内製化をめざす企業向け。講義とハンズオンの組み合わせで、内容はご要望に合わせて調整。
        </p>
      </div>

      <div className="fields">
        {points.map((point, i) => (
          <div className="field" key={point.n} {...reveal(i)}>
            <span className="field__n">{point.n}</span>
            <p className="field__t">{point.title}</p>
            <p className="field__d">{point.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
