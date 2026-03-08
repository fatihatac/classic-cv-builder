import { useState, useCallback } from 'react';

interface HistoryState<T> {
  past: T[];
  present: T;
  future: T[];
}

export function useHistory<T>(initialState: T | (() => T)) {
  const [history, setHistory] = useState<HistoryState<T>>(() => {
    const present = initialState instanceof Function ? (initialState as () => T)() : initialState;
    return {
      past: [],
      present,
      future: [],
    };
  });

  const { past, present, future } = history;

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;

      const previous = prev.past[prev.past.length - 1];
      const newPast = prev.past.slice(0, prev.past.length - 1);

      return {
        past: newPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;

      const next = prev.future[0];
      const newFuture = prev.future.slice(1);

      return {
        past: [...prev.past, prev.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const set = useCallback((newState: T | ((prevState: T) => T)) => {
    setHistory((prev) => {
      const resolvedState = newState instanceof Function ? newState(prev.present) : newState;
      
      if (resolvedState === prev.present) return prev;

      return {
        past: [...prev.past, prev.present],
        present: resolvedState,
        future: [],
      };
    });
  }, []);

  const reset = useCallback((newState: T) => {
    setHistory({
      past: [],
      present: newState,
      future: [],
    });
  }, []);

  return {
    state: present,
    set,
    undo,
    redo,
    canUndo,
    canRedo,
    reset
  };
}
