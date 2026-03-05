import React from "react";
import _ from "lodash";

import styles from "./BarChart.module.css";
import { normalize } from "@/utils";
import clsx from "clsx";

interface BarChartData {
  value: number;
  label: string;
}

interface BarChartProps {
  data: BarChartData[];
}

function BarChart({ data }: BarChartProps) {
  const maxAmount = _.maxBy(data, (d) => d.value)?.value;

  if (!maxAmount) {
    throw new Error("Failed to calculate max amount");
  }

  return (
    <div className={styles.wrapper}>
      {data.map(({ value, label }) => {
        const height = normalize(value, 0, maxAmount, 0, 100);

        return (
          <Bar
            height={height}
            key={label}
            value={value}
            label={label}
            color={value === maxAmount ? "blue" : "red"}
          />
        );
      })}
    </div>
  );
}

interface BarProps {
  height: number;
  value: number;
  label: string;
  color: "red" | "blue";
}

function Bar({ value, label, height, color }: BarProps) {
  return (
    <div className={styles.barWrapper}>
      <div className={styles.barContainer}>
        <div
          className={clsx(styles.bar, styles[color])}
          style={{ height: `${height}%` }}
        />
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default BarChart;
