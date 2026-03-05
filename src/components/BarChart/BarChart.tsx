import React from "react";
import _ from "lodash";

import styles from "./BarChart.module.css";
import { normalize } from "@/utils";
import clsx from "clsx";

interface BarChartData {
  value: number;
  label: string;
}

interface BarChartConfig {
  height: number;
  width: number;
}

interface BarChartProps {
  data: BarChartData[];
  config: BarChartConfig;
}

const LABEL_GAP = 16;

function BarChart({ data, config }: BarChartProps) {
  const { height: viewboxHeight, width: viewboxWidth } = config;

  const numberOfBars = data.length;
  const gridLineWidth = viewboxWidth / numberOfBars;
  const maxAmount = _.maxBy(data, (d) => d.value)?.value;

  if (!maxAmount) {
    throw new Error("Failed to calculate max amount");
  }

  return (
    <svg
      viewBox={`0 0 ${viewboxWidth} ${viewboxHeight}`}
      preserveAspectRatio='none'
      className={styles.wrapper}
    >
      {data.map(({ value, label }, index) => {
        const padding = gridLineWidth * 0.17;
        const barWidth = gridLineWidth - padding;

        const height = normalize(
          value,
          0,
          maxAmount,
          0,
          viewboxHeight,
        );

        const x = normalize(
          index,
          0,
          numberOfBars - 1,
          0,
          viewboxWidth - barWidth,
        );

        const y = viewboxHeight - height - 24;

        const labelX = x + barWidth / 2;

        return (
          <g key={label}>
            <rect
              className={clsx(
                styles.bar,
                value === maxAmount && styles.max,
              )}
              x={x}
              y={y}
              width={barWidth}
              height={height}
              rx='3'
            />

            <text
              className={styles.label}
              x={labelX}
              y={viewboxHeight}
              textAnchor='middle'
              dominantBaseline='auto'
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default BarChart;
