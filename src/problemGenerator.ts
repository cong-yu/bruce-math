import type { LevelConfig } from "./levels";

export interface Problem {
  operands: number[];
  answer: number;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeOperands(level: LevelConfig): number[] {
  return level.operandRanges.map(([min, max]) => randomInt(min, max));
}

function computeProblem(level: LevelConfig): Problem {
  switch (level.operation) {
    case "add": {
      const [a, b] = makeOperands(level);
      return { operands: [a, b], answer: a + b };
    }
    case "subtract": {
      let [a, b] = makeOperands(level);
      if (b > a) [a, b] = [b, a];
      return { operands: [a, b], answer: a - b };
    }
    case "multiply": {
      const [a, b] = makeOperands(level);
      return { operands: [a, b], answer: a * b };
    }
    case "divide": {
      // Generate divisor and quotient from the configured ranges so the
      // dividend always divides evenly.
      const [divisor, quotient] = makeOperands(level);
      return { operands: [divisor * quotient, divisor], answer: quotient };
    }
  }
}

function problemKey(problem: Problem): string {
  return problem.operands.join(",");
}

export function generateProblemSet(level: LevelConfig): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();

  // Avoid duplicate problems within the same set; bail out after enough
  // attempts in case the operand ranges are too small to fit problemCount
  // unique combinations.
  let attempts = 0;
  const maxAttempts = level.problemCount * 50;

  while (problems.length < level.problemCount && attempts < maxAttempts) {
    attempts++;
    const problem = computeProblem(level);
    const key = problemKey(problem);
    if (seen.has(key)) continue;
    seen.add(key);
    problems.push(problem);
  }

  return problems;
}
