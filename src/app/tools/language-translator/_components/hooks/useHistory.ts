import { useCallback, useState } from "react";
import { HISTORY_LIMIT } from "../constants";
import type { HistoryState } from "../types";

export function useHistory() {
  const [history, setHistory] = useState<HistoryState[]>(() => [
    { text: "", timestamp: Date.now() },
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const addToHistory = useCallback(
    (newText: string) => {
      setHistory((prev) => {
        // Remove any future history when adding new text
        const newHistory = prev.slice(0, historyIndex + 1);
        // Add new state
        newHistory.push({ text: newText, timestamp: Date.now() });
        // Limit history to HISTORY_LIMIT entries
        if (newHistory.length > HISTORY_LIMIT) {
          newHistory.shift();
          return newHistory;
        }
        return newHistory;
      });
      setHistoryIndex((prev) => Math.min(prev + 1, HISTORY_LIMIT - 1));
    },
    [historyIndex],
  );

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      return history[newIndex].text;
    }
    return null;
  }, [historyIndex, history]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      return history[newIndex].text;
    }
    return null;
  }, [historyIndex, history]);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return {
    history,
    historyIndex,
    addToHistory,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
