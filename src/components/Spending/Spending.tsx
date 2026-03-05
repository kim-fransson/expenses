import React from "react";
import BarChart from "../BarChart";

import styles from "./Spending.module.css";
import { DaySpending } from "@/types/data";

interface SpendingProps {
  total: number;
  previousLastMonth: number;
  lastSevenDays: DaySpending[];
}

function Spending({
  total,
  previousLastMonth,
  lastSevenDays,
}: SpendingProps) {
  const percentageChange =
    ((total - previousLastMonth) / previousLastMonth) * 100;

  return (
    <article className={styles.wrapper}>
      <h2 className={styles.heading}>Spending - Last 7 days</h2>

      <div className={styles.chart}>
        <BarChart
          data={lastSevenDays.map(({ day, amount }) => ({
            value: amount,
            label: day,
          }))}
        />
      </div>
      <div className={styles.separator} role='separator' />

      <div className={styles.summary}>
        <div className={styles.totalGroup}>
          <Label>Total this month</Label>
          <span className={styles.totalValue}>
            ${total.toFixed(2)}
          </span>
        </div>

        <div className={styles.comparisonGroup}>
          <span className={styles.percentage}>
            {percentageChange > 0 && "+"}
            {percentageChange.toFixed(1)}%
          </span>
          <Label>from last month</Label>
        </div>
      </div>
    </article>
  );
}

interface LabelProps {
  children: React.ReactNode;
}

function Label({ children }: LabelProps) {
  return <span className={styles.label}>{children}</span>;
}

export default Spending;
