import MyBalance from "@/components/MyBalance";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <MyBalance balance={921.48} />
      </main>
    </div>
  );
}
