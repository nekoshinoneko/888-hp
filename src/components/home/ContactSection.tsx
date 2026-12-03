import { reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/content/site";

/**
 * 7. お問い合わせ
 * 問い合わせフォーム（/contact）はまだ動いていないので、リンクしない（代表の指示）。
 * 当面の窓口は公式Xと代表のX。フォームができたらここに戻す。
 */
export function ContactSection() {
  return (
    <section className="contact wrap" id="contact">
      <p className="eyebrow" {...reveal()}>
        お問い合わせ
      </p>
      <h2 {...reveal(1)}>開発・研修のご相談</h2>
      <p className="lede" {...reveal(2)}>
        ご連絡は公式X、または代表 篠原のXまで。要件が固まる前の段階から受付。
      </p>
      <div className="contact__actions" {...reveal(3)}>
        <a
          className="btn"
          href={siteConfig.x}
          target="_blank"
          rel="noopener noreferrer"
        >
          公式X（@888_inc）
        </a>
        <a
          className="btn btn--ghost"
          href={siteConfig.founderX}
          target="_blank"
          rel="noopener noreferrer"
        >
          代表 篠原 晴哉のX
        </a>
      </div>
    </section>
  );
}
