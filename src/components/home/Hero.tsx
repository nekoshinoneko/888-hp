import { Logo888 } from "@/components/brand/Logo888";

/**
 * 1. ファーストビュー
 *
 * 社名がアニメーションで出てくるだけ。
 * ロゴを左から描き出し、中央の8を点灯させてから、事業を出す。
 * 社名の読み（カタカナ）は出さない（代表の指示）。
 * 動きはすべて CSS（home.css の .hero__*）。JSは使わない。
 *
 * 以前の野球のコマ送り＋漫画のトンネル（HeroStage / HeroPitch）と、
 * 全画面の幕（Opening）は外した（2026年12月、代表の指示）。
 * ロゴは Logo888（01_横長.svg の写し）。影・縁取りを足さず、縦横比も変えない。
 */
export function Hero() {
  return (
    <section className="hero wrap">
      {/* ロゴ自体に「株式会社888」と書いてあるので、見出しはロゴにする。
          読み上げはロゴの aria-label（株式会社888）が持つ */}
      <h1 className="hero__title">
        <Logo888 className="hero__logo" sparkClassName="hero__spark" />
      </h1>
      <p className="hero__tag">システム開発／AWS・AI研修／DemoStage</p>
    </section>
  );
}
