import type { LevelConfig } from "./levels";
import type { useProgress } from "./useProgress";

interface HistoryScreenProps {
  level: LevelConfig;
  progress: ReturnType<typeof useProgress>;
  onBack: () => void;
}

export function HistoryScreen({ level, progress, onBack }: HistoryScreenProps) {
  const attempts = [...(progress.progress[level.id] ?? [])].reverse();

  return (
    <div className="screen history-screen">
      <h1>{level.title}</h1>
      <p className="history-screen__subtitle">{level.id} session history</p>

      {attempts.length === 0 ? (
        <p>No attempts yet.</p>
      ) : (
        <ul className="history-list">
          {attempts.map((attempt, i) => {
            const ratio = attempt.score / attempt.total;
            const date = new Date(attempt.date);
            return (
              <li key={i} className="history-list__item">
                <span className="history-list__date">
                  {date.toLocaleDateString(undefined, { month: "short", day: "numeric" })}{" "}
                  {date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}
                </span>
                <span
                  className={`history-list__score ${
                    ratio >= 0.7 ? "history-list__score--good" : ""
                  }`}
                >
                  {attempt.score} / {attempt.total}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <button className="link-button" onClick={onBack}>
        Back to levels
      </button>
    </div>
  );
}
