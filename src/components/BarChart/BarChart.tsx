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

const VIEWBOX_HEIGHT = 174;
const VIEWBOX_WIDTH = 280;
const LABEL_GAP = 16;

function BarChart({ data }: BarChartProps) {
  const numberOfBars = data.length;
  const gridLineWidth = VIEWBOX_WIDTH / numberOfBars;
  const maxAmount = _.maxBy(data, (d) => d.value)?.value;

  if (!maxAmount) {
    throw new Error("Failed to calculate max amount");
  }

  return (
    <svg
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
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
          VIEWBOX_HEIGHT,
        );

        const x = normalize(
          index,
          0,
          numberOfBars - 1,
          0,
          VIEWBOX_WIDTH - barWidth,
        );

        const y = VIEWBOX_HEIGHT - height - LABEL_GAP;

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
              y={VIEWBOX_HEIGHT}
              textAnchor='middle'
              dominantBaseline='auto'
              fill='black'
              fontSize='0.75rem'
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
