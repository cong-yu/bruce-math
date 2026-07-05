import { useMemo, useState } from "react";
import type { LevelConfig } from "./levels";
import { OPERATION_SYMBOL } from "./levels";
import { generateProblemSet, type Problem } from "./problemGenerator";
import { ProblemCard, type Feedback } from "./ProblemCard";

export interface PracticeResult {
  score: number;
  total: number;
  missed: Problem[];
}

interface PracticeScreenProps {
  level: LevelConfig;
  onComplete: (result: PracticeResult) => void;
  onExit: () => void;
}

export function PracticeScreen({ level, onComplete, onExit }: PracticeScreenProps) {
  const problems = useMemo(() => generateProblemSet(level), [level]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback>("none");
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Problem[]>([]);

  const problem = problems[index];
  const isLast = index === problems.length - 1;

  function handleCheck() {
    const isCorrect = Number(answer) === problem.answer;
    if (isCorrect) {
      setScore((s) => s + 1);
      setFeedback("correct");
    } else {
      setMissed((m) => [...m, problem]);
      setFeedback("incorrect");
    }
  }

  function handleNext() {
    if (isLast) {
      onComplete({ score, total: problems.length, missed });
      return;
    }
    setIndex((i) => i + 1);
    setAnswer("");
    setFeedback("none");
  }

  return (
    <div className="screen practice-screen">
      <header className="practice-screen__header">
        <button className="link-button" onClick={onExit}>
          ← Levels
        </button>
        <h1>{level.title}</h1>
        <span className="practice-screen__progress">
          {index + 1} / {problems.length}
        </span>
      </header>

      <ProblemCard
        key={index}
        problem={problem}
        operatorSymbol={OPERATION_SYMBOL[level.operation]}
        answer={answer}
        onAnswerChange={setAnswer}
        feedback={feedback}
        onCheck={handleCheck}
        disabled={feedback !== "none"}
      />

      <div className="practice-screen__actions">
        {feedback === "none" ? (
          <button className="primary-button" disabled={answer === ""} onClick={handleCheck}>
            Check
          </button>
        ) : (
          <button className="primary-button" onClick={handleNext}>
            {isLast ? "See results" : "Next"}
          </button>
        )}
      </div>
    </div>
  );
}
