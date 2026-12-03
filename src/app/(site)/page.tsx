import { Claim } from "@/components/home/Claim";
import { ContactSection } from "@/components/home/ContactSection";
import { EventSection } from "@/components/home/EventSection";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Proof } from "@/components/home/Proof";
import { TrainingSection } from "@/components/home/TrainingSection";

/**
 * トップページ。
 *   1 ファーストビュー（社名のアニメーション）/ 2 システム開発 / 研修 /
 *   3 私たちについて / 6 イベント事業 / 7 お問い合わせ / 8 フッター（layout.tsx）
 *
 * 2026年12月の見直しで外したもの（ファイルは残してある）：
 *   - 野球のコマ送り＋漫画のトンネル（HeroStage / HeroPitch）と全画面の幕（Opening）
 *   - 旧4「取り組んでいる領域」（2 の最後の1枚にまとめた）
 *   - 5 ブログ（BlogSection）
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Claim />
      <TrainingSection />
      <Proof />
      <EventSection />
      <ContactSection />
    </main>
  );
}
