import styles from "./MyBalance.module.css";
import Logo from "../Logo";

interface MyBalanceProps {
  balance: number;
}

function MyBalance({ balance }: MyBalanceProps) {
  return (
    <article className={styles.wrapper}>
      <div className={styles.balanceGroup}>
        <h2 className={styles.heading}>My balance</h2>
        <p className={styles.balance}>${balance}</p>
      </div>
      <div className={styles.logoWrapper}>
        <Logo />
      </div>
    </article>
  );
}

export default MyBalance;
