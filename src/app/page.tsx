import MyBalance from "@/components/MyBalance";
import styles from "./page.module.css";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Spending from "@/components/Spending";
import { getExpensesData } from "@/helpers";

export default async function Home() {
  const { balance, total, previous, lastSevenDays } =
    await getExpensesData();
  return (
    <div className={styles.page}>
      <MaxWidthWrapper as='main' className={styles.main}>
        <MyBalance balance={balance} />
        <Spending
          total={total}
          previousLastMonth={previous}
          lastSevenDays={lastSevenDays}
        />
      </MaxWidthWrapper>
    </div>
  );
}
