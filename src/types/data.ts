export type DayAbbrev =
  | "mon"
  | "tue"
  | "wed"
  | "thu"
  | "fri"
  | "sat"
  | "sun";

export interface DaySpending {
  day: DayAbbrev;
  amount: number;
}

export interface SpendingData {
  balance: number;
  total: number;
  previous: number;
  lastSevenDays: DaySpending[];
}
