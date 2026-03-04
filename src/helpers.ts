import fs from "fs/promises";
import path from "path";
import { SpendingData } from "./types/data";

export async function getExpensesData() {
  const filePath = path.join(
    process.cwd(),
    "src",
    "data",
    "expenses.json",
  );
  const file = await fs.readFile(filePath, "utf8");

  const data: SpendingData = JSON.parse(file);

  return data;
}
