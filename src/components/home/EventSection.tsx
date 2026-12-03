import { RuledHeading } from "@/components/layout/RuledHeading";
import { reveal } from "@/components/motion/reveal";
import { asset, mediaUrl } from "@/content/site";

/**
 * 6. イベント事業（DemoStage）。全体の約1/3の比重（指示書 1.3）。
 *
 * イベント協賛の募集導線はここに置かない。別LPの担当（指示書 1.3）。
 *
 * 前回の数字と写真は「DemoStage in Spring 協賛提案資料（888紹介版）」から。
 * 数字は参加後アンケート（回答39名）の集計で、会社の実績ではなくイベントの記録。
 */
const stats = [
  { value: "39", unit: "名", label: "参加学生" },
  { value: "22", unit: "作品", label: "展示・投票対象" },
  { value: "16", unit: "校", label: "関西中心／東京・名古屋・千葉からも" },
  { value: "4.53", unit: "/5", label: "満足度の平均" },
];

const program = [
  {
    n: "LT",
    title: "作品のピッチ",
    description: "自作プロダクトを、学生自身の言葉で発表",
  },
  {
    n: "展示",
    title: "実機展示",
    description: "動くアプリやソースコードを、その場で体験",
  },
  {
    n: "交流",
    title: "技術ファーストの交流",
    description: "何をつくったか、どう実装したかを起点にした交流",
  },
];

const facts = [
  { term: "前回", detail: "DemoStage in Summer／2026年8月2日（日）大阪市内" },
  { term: "最優秀賞", detail: "GitHub Planet（参加者投票 1位）" },
  { term: "企業賞", detail: "EchoCapsule（LOCAL STAGE賞）" },
  { term: "主催", detail: "株式会社888 × 株式会社ローカルイノベーション" },
  { term: "次回", detail: "DemoStage in Spring／2027年3月7日（日）大阪市内" },
];

export function EventSection() {
  return (
    <section className="event" id="event">
      <div className="wrap">
        <RuledHeading
          title="イベント事業"
          caption="学生エンジニアのためのプロダクト展示イベント"
        />

        <div className="ds" {...reveal(1)}>
          <div className="ds__lead">
            <p className="ds__name">
              DemoStage<span>デモステージ</span>
            </p>
            <p className="lede">
              自作プロダクトのピッチと実機展示に特化した、学生エンジニアのためのイベント。
              株式会社ローカルイノベーションとの共同主催。
            </p>
            <p className="lede">
              スライドではなく、動くアプリとソースコードを前に話す場。
              関西の学生エンジニアが、つくったもので評価される機会として開催。
            </p>
            <div className="ds__actions">
              <a
                className="btn btn--ghost"
                href={mediaUrl("/demostage-in-summer-report")}
              >
                開催レポートを読む
              </a>
              <a
                className="btn btn--ghost"
                href="https://career-select.connpass.com/event/394872/"
              >
                connpassのページ
              </a>
            </div>
          </div>

          <dl className="ds__facts">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 前回の様子。集合写真を大きく、表彰の2枚を横に並べる */}
        <div className="ds__photos" {...reveal(2)}>
          <figure className="ds__photo ds__photo--main">
            <img
              src={asset("/assets/demostage/summer-group.webp")}
              alt="DemoStage in Summer の参加者の集合写真"
              width={1280}
              height={855}
              loading="lazy"
              decoding="async"
            />
            <figcaption>DemoStage in Summer（2026年8月2日）</figcaption>
          </figure>
          <figure className="ds__photo">
            <img
              src={asset("/assets/demostage/summer-award-grand.webp")}
              alt="最優秀賞 GitHub Planet の表彰"
              width={1280}
              height={855}
              loading="lazy"
              decoding="async"
            />
            <figcaption>最優秀賞 GitHub Planet</figcaption>
          </figure>
          <figure className="ds__photo">
            <img
              src={asset("/assets/demostage/summer-award-sponsor.webp")}
              alt="企業賞 EchoCapsule の表彰"
              width={1280}
              height={855}
              loading="lazy"
              decoding="async"
            />
            <figcaption>企業賞 EchoCapsule</figcaption>
          </figure>
        </div>

        <div className="ds__stats" {...reveal(2)}>
          {stats.map((s) => (
            <div key={s.label}>
              <p className="ds__num">
                {s.value}
                <span>{s.unit}</span>
              </p>
              <p className="ds__label">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="ds__note">※ 前回の参加後アンケート（回答39名）より</p>

        <ul className="ds__prog" {...reveal(3)}>
          {program.map((item) => (
            <li key={item.n}>
              <span className="ds__k">{item.n}</span>
              <span>
                <b>{item.title}</b>
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
