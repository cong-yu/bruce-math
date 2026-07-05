import type { LevelConfig } from "./levels";
import { OPERATION_SYMBOL } from "./levels";
import type { PracticeResult } from "./PracticeScreen";

interface ResultsScreenProps {
  level: LevelConfig;
  result: PracticeResult;
  onRetry: () => void;
  onHome: () => void;
}

function encouragement(ratio: number): string {
  if (ratio === 1) return "Perfect score! 🌟";
  if (ratio >= 0.9) return "Amazing job! 🎉";
  if (ratio >= 0.7) return "Great work! 👍";
  return "Nice try! Keep practicing. 💪";
}

export function ResultsScreen({ level, result, onRetry, onHome }: ResultsScreenProps) {
  const ratio = result.score / result.total;
  const symbol = OPERATION_SYMBOL[level.operation];

  return (
    <div className="screen results-screen">
      <h1>{encouragement(ratio)}</h1>
      <p className="results-screen__score">
        {result.score} / {result.total} correct
      </p>

      {result.missed.length > 0 && (
        <div className="results-screen__missed">
          <h2>Let's review these:</h2>
          <ul>
            {result.missed.map((problem, i) => (
              <li key={i}>
                {problem.operands[0]} {symbol} {problem.operands[1]} = {problem.answer}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="results-screen__actions">
        <button className="primary-button" onClick={onRetry}>
          Try again
        </button>
        <button className="link-button" onClick={onHome}>
          Back to levels
        </button>
      </div>
    </div>
  );
}
