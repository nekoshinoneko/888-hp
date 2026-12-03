import { asset } from "@/content/site";

/**
 * ファーストビューの前半（トンネルに入るまで）
 *
 * 1球の顛末をコマ送りで見せる。13枚。
 *
 *   前半（6枚）  投手：セット → 足上げ → 踏み込み → 腕を上げる → リリース
 *   後半（7枚）  打者：投球が届く → 構える → 振る → 当たる → 打球 → ホームラン
 *   → その打球を視点が追いかける形で、既存のトンネル（.corridor）に入る
 *
 * 絵は外部に描き起こしたもの（public/assets/hero/）。
 * 元は docs/art/seq12.jpg の12コマシートで、docs/art/seq.py が切り出す。
 * インパクトの1枚だけ別に高解像度で描かれているので（impact-wide.jpg）、
 * p10w としてそのまま挟んでいる。
 *
 * 地がほぼ白で集中線しか入っていない絵なので、人物を切り抜いていない。
 * seq.py が地を純白へ飛ばし、四辺の不透明度を落として紙の端をページへ
 * 溶かしてある。だからコマ枠も白フチも要らない。
 *
 * 消失点に白球を置いていたが外した。線画の漫画の中に、こちらで描いた
 * ベクターの球を混ぜると material が違って浮く。打球はコマの絵の中に
 * 描かれているので、そちらに任せる。
 *
 * 13枚とも eager で読む。切り替わった瞬間に読み込み中だと白く抜けるため。
 * 最初に出る1枚だけ fetchPriority を上げている。
 *
 * 装飾なので aria-hidden。読み上げに要るテキストは h1 と各コマのセリフが持つ。
 */

type Cel = {
  /** public/assets/hero/ のファイル名 */
  name: string;
  /** この絵が出る --p の範囲。両端で瞬時に切り替わる（パラパラ漫画） */
  in: number;
  out: number;
  /** 画像の実寸。比を固定してレイアウトのずれを防ぐ */
  w: number;
  h: number;
};

/** 前半：投げるまで。--p 0 → 0.14 を6枚で割る */
const A: Cel[] = [
  { name: "p01", in: -1, out: 0.02333, w: 325, h: 238 },
  { name: "p02", in: 0.01933, out: 0.04667, w: 325, h: 238 },
  { name: "p03", in: 0.04267, out: 0.07, w: 325, h: 238 },
  { name: "p04", in: 0.066, out: 0.09333, w: 325, h: 238 },
  { name: "p05", in: 0.08933, out: 0.11667, w: 325, h: 222 },
  { name: "p06", in: 0.11267, out: 2, w: 325, h: 222 },
];

/** 後半：打つまで。--p 0.14 → 0.25 を7枚で割る */
const B: Cel[] = [
  { name: "p07", in: -1, out: 0.1557, w: 325, h: 222 },
  { name: "p08", in: 0.1517, out: 0.1714, w: 325, h: 222 },
  { name: "p09", in: 0.1674, out: 0.1871, w: 325, h: 220 },
  { name: "p10", in: 0.1831, out: 0.2029, w: 325, h: 220 },
  // ここだけ別描き起こしの高解像度。いちばん見せたい瞬間なので大きく使う
  { name: "p10w", in: 0.1989, out: 0.2186, w: 1369, h: 737 },
  { name: "p11", in: 0.2146, out: 0.2343, w: 325, h: 220 },
  { name: "p12", in: 0.2303, out: 2, w: 325, h: 220 },
];

function Frame({ cel, first }: { cel: Cel; first?: boolean }) {
  return (
    <picture
      className="pf-frame"
      style={{ "--in": cel.in, "--out": cel.out } as React.CSSProperties}
    >
      <source srcSet={asset(`/assets/hero/${cel.name}.avif`)} type="image/avif" />
      <source srcSet={asset(`/assets/hero/${cel.name}.webp`)} type="image/webp" />
      {/* 装飾なので alt は空。next/image を使わないのは PostList と同じ理由で、
          寸法が固定の静的アセットだから（basePath だけ asset() で付ける） */}
      <img
        src={asset(`/assets/hero/${cel.name}.webp`)}
        alt=""
        width={cel.w}
        height={cel.h}
        decoding="async"
        /* 13枚が同時に降ってくると最初の1枚が後回しになる。優先度で順番だけ付ける
           （lazy にはしない。切り替わった瞬間に読み込み中だと白く抜けるため） */
        fetchPriority={first ? "high" : "low"}
      />
    </picture>
  );
}

export function HeroPitch() {
  return (
    <div className="pitch" aria-hidden="true">
      <div className="pitch__side">
        {A.map((c, i) => (
          <Frame key={c.name} cel={c} first={i === 0} />
        ))}
      </div>

      <div className="pitch__pov">
        {B.map((c) => (
          <Frame key={c.name} cel={c} />
        ))}
      </div>

      {/* 視点が振り向くときの効果線。コマの外まで流す */}
      <span className="pitch__whip" />
    </div>
  );
}
