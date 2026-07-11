import { LEVELS } from "./levels";
import type { useProgress } from "./useProgress";

interface HomeScreenProps {
  progress: ReturnType<typeof useProgress>;
  onSelectLevel: (levelId: string) => void;
  onViewHistory: (levelId: string) => void;
}

export function HomeScreen({ progress, onSelectLevel, onViewHistory }: HomeScreenProps) {
  return (
    <div className="screen home-screen">
      <h1>Bruce's Math Practice</h1>
      <p className="home-screen__subtitle">Pick a level to start</p>

      <div className="level-grid">
        {LEVELS.map((level) => {
          const unlocked = progress.isUnlocked(level.id);
          const best = progress.getBestScore(level.id);

          return (
            <div key={level.id} className={`level-card ${unlocked ? "" : "level-card--locked"}`}>
              <button
                className="level-card__main"
                disabled={!unlocked}
                onClick={() => onSelectLevel(level.id)}
              >
                <span className="level-card__id">{level.id}</span>
                <span className="level-card__title">{level.title}</span>
                {unlocked ? (
                  best ? (
                    <span className="level-card__best">
                      Best: {best.score} / {best.total}
                    </span>
                  ) : (
                    <span className="level-card__best">Not tried yet</span>
                  )
                ) : (
                  <span className="level-card__lock">🔒 Locked</span>
                )}
              </button>
              {best && (
                <button className="link-button" onClick={() => onViewHistory(level.id)}>
                  View history
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
