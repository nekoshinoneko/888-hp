import { reveal } from "@/components/motion/reveal";

/**
 * 3. 私たちについて
 * 実績の数字は書かない。設立直後で出せる数字がないため（指示書「絶対に守ること > コピー」）。
 */
const rows = [
  {
    key: "代表",
    title: "篠原 晴哉",
    description:
      "ECCコンピュータ専門学校でIoT部を創部、2年間部長。THE HACK 発案・運営、うめきたTechBase 企画・運営。",
  },
  {
    key: "メンバー",
    title: "関西の若手エンジニア",
    description:
      "大阪・関西の学生・若手エンジニアが中心。AI駆動開発を実践。",
  },
  {
    key: "グループ",
    title: "3社での役割分担",
    description:
      "営業・研修窓口：株式会社UX-HATCH／システム開発：株式会社888／IT特化の就労支援：株式会社ダレノカントリー",
  },
];

export function Proof() {
  return (
    <section className="sec wrap" id="proof">
      <div className="sec__head">
        <p className="eyebrow" {...reveal()}>
          私たちについて
        </p>
        <h2 {...reveal(1)}>大阪・関西にルーツを持つ開発会社</h2>
      </div>

      <div className="proof">
        {rows.map((row, i) => (
          <div className="proof__row" key={row.key} {...reveal(i)}>
            <p className="proof__k">{row.key}</p>
            <div>
              <p className="proof__t">{row.title}</p>
              <p className="proof__d">{row.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
