import { PageIntro, SectionHeading } from '../components';
import { consultationTopics } from '../site-data';

export const metadata = {
  title: 'お問い合わせ | 株式会社ナレッジグローツリー',
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="お問い合わせ"
        title="相談内容がまとまっていなくても、詰まりから書けます。"
        lead="AI導入、研修、業務システム、IT基盤のどれから相談すべきか決まっていなくても構いません。いま起きている状況から整理します。"
      />

      <section className="section contact-layout" aria-labelledby="contact-form-title">
        <div>
          <SectionHeading eyebrow="Contact" title="相談フォーム">
            <p>
              実際の送信先とプライバシーポリシー確認後に送信機能を有効化します。
              現時点では、必要項目の設計として表示しています。
            </p>
          </SectionHeading>
          <div className="contact-checks">
            <h3>書ける範囲でよい項目</h3>
            <ul className="check-list">
              <li>いま困っている業務</li>
              <li>使われていないツールや研修内容</li>
              <li>引き継げていない判断や手順</li>
              <li>相談したい時期や対象人数</li>
            </ul>
          </div>
        </div>

        <form className="contact-form" aria-describedby="form-note">
          <label>
            <span>会社名</span>
            <input type="text" name="company" autoComplete="organization" placeholder="株式会社〇〇" />
          </label>
          <label>
            <span>氏名</span>
            <input type="text" name="name" autoComplete="name" placeholder="山田 太郎" />
          </label>
          <label>
            <span>メールアドレス</span>
            <input type="email" name="email" autoComplete="email" placeholder="name@example.com" />
          </label>
          <label>
            <span>相談テーマ</span>
            <select name="topic" defaultValue="">
              <option value="" disabled>
                選択してください
              </option>
              {consultationTopics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            <span>相談内容</span>
            <textarea name="message" rows="7" placeholder="今起きている詰まりを書いてください。" />
          </label>
          <p className="form-error" role="status">
            入力内容に不備がある場合は、ここに具体的なエラーを表示します。
          </p>
          <button className="button primary wide" type="submit" disabled>
            送信先確認後に有効化
          </button>
          <p className="form-note" id="form-note">
            送信機能、個人情報の扱い、返信目安は公開前に確認します。
          </p>
        </form>
      </section>
    </main>
  );
}
