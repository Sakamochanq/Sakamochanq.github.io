import styles from "./Home.module.css";
import Profile from "../Profile/Profile";

const facts = [
  { label: "使用言語", value: "Python" },
  { label: "専攻", value: "空間情報工学" },
  { label: "趣味", value: "旅行・映画鑑賞" },
  { label: "漫画", value: "チェンソーマン・宝石の国" },
];

export default function Home() {
  return (
    <section className={styles.screen} aria-label="メイン画面">
      <Profile />
      <dl className={styles.facts} aria-label="プロフィール情報">
        {facts.map(({ label, value }) => (
          <div className={styles.fact} key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <footer className={styles.footer} aria-label="フッター">
        <img className={styles.popGirl} src="/pop.png" alt="" draggable={false} />
      </footer>
    </section>
  );
}
