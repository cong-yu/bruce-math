import type { Problem } from "./problemGenerator";

export type Feedback = "none" | "correct" | "incorrect";

interface ProblemCardProps {
  problem: Problem;
  operatorSymbol: string;
  answer: string;
  onAnswerChange: (value: string) => void;
  feedback: Feedback;
  onCheck: () => void;
  disabled: boolean;
}

export function ProblemCard({
  problem,
  operatorSymbol,
  answer,
  onAnswerChange,
  feedback,
  onCheck,
  disabled,
}: ProblemCardProps) {
  const [top, bottom] = problem.operands;

  return (
    <div className={`problem-card problem-card--${feedback}`}>
      <div className="problem-card__sum">
        <div className="problem-card__row">
          <span className="problem-card__operator" />
          <span className="problem-card__digits">{top}</span>
        </div>
        <div className="problem-card__row">
          <span className="problem-card__operator">{operatorSymbol}</span>
          <span className="problem-card__digits">{bottom}</span>
        </div>
        <div className="problem-card__line" />
        <div className="problem-card__row">
          <span className="problem-card__operator" />
          <input
            className="problem-card__input"
            type="number"
            inputMode="numeric"
            value={answer}
            disabled={disabled}
            onChange={(e) => onAnswerChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !disabled && answer !== "") onCheck();
            }}
            autoFocus
          />
        </div>
      </div>

      {feedback === "incorrect" && (
        <p className="problem-card__correction">
          Correct answer: <strong>{problem.answer}</strong>
        </p>
      )}
    </div>
  );
}
