import { useState } from "react";
import { getLevel } from "./levels";
import { useProgress } from "./useProgress";
import { HomeScreen } from "./HomeScreen";
import { PracticeScreen, type PracticeResult } from "./PracticeScreen";
import { ResultsScreen } from "./ResultsScreen";
import { HistoryScreen } from "./HistoryScreen";

type Screen =
  | { name: "home" }
  | { name: "practice"; levelId: string }
  | { name: "results"; levelId: string; result: PracticeResult }
  | { name: "history"; levelId: string };

function App() {
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const progress = useProgress();

  if (screen.name === "home") {
    return (
      <HomeScreen
        progress={progress}
        onSelectLevel={(levelId) => setScreen({ name: "practice", levelId })}
        onViewHistory={(levelId) => setScreen({ name: "history", levelId })}
      />
    );
  }

  const level = getLevel(screen.levelId);
  if (!level) {
    setScreen({ name: "home" });
    return null;
  }

  if (screen.name === "practice") {
    return (
      <PracticeScreen
        level={level}
        onExit={() => setScreen({ name: "home" })}
        onComplete={(result) => {
          progress.recordAttempt(level.id, result.score, result.total);
          setScreen({ name: "results", levelId: level.id, result });
        }}
      />
    );
  }

  if (screen.name === "history") {
    return (
      <HistoryScreen
        level={level}
        progress={progress}
        onBack={() => setScreen({ name: "home" })}
      />
    );
  }

  return (
    <ResultsScreen
      level={level}
      result={screen.result}
      onRetry={() => setScreen({ name: "practice", levelId: level.id })}
      onHome={() => setScreen({ name: "home" })}
    />
  );
}

export default App;
