export type Operation = "add" | "subtract" | "multiply" | "divide";

export interface LevelConfig {
  id: string;
  title: string;
  operation: Operation;
  /** Inclusive [min, max] range for each operand, in order. */
  operandRanges: [number, number][];
  problemCount: number;
}

export const OPERATION_SYMBOL: Record<Operation, string> = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
};

export const LEVELS: LevelConfig[] = [
  {
    id: "D7a",
    title: "2-digit × 1-digit multiplication",
    operation: "multiply",
    operandRanges: [
      [10, 99],
      [2, 9],
    ],
    problemCount: 12,
  },
];

export function getLevel(id: string): LevelConfig | undefined {
  return LEVELS.find((level) => level.id === id);
}
