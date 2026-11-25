import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
export type RequestRecord = {
  id: string;
  kind: 'event' | 'service';
  itemId: string;
  name: string;
  guests: number;
  date: string;
  time: string;
  option: string;
  total: number;
  createdAt: string;
};
type State = {
  onboarded: boolean;
  favourites: string[];
  comparison: string[];
  records: RequestRecord[];
  notes: Record<string, string>;
};
const initial: State = {
  onboarded: false,
  favourites: [],
  comparison: [],
  records: [],
  notes: {},
};
const key = '@flavour-house/state-v1';
type Store = State & {
  ready: boolean;
  loadError: boolean;
  retryLoad: () => void;
  finishOnboarding: () => Promise<void>;
  toggleFavourite: (id: string) => Promise<void>;
  setComparison: (ids: string[]) => Promise<void>;
  saveRecord: (record: RequestRecord) => Promise<void>;
  removeRecord: (id: string) => Promise<void>;
  saveNote: (id: string, note: string) => Promise<void>;
};
const Context = createContext<Store | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const writable = useRef(false);
  const ref = useRef(state);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    let mounted = true;
    setReady(false);
    setLoadError(false);
    AsyncStorage.getItem(key)
      .then(raw => {
        if (!raw) {
          writable.current = true;
          return;
        }
        const data = JSON.parse(raw);
        if (
          typeof data.onboarded !== 'boolean' ||
          !Array.isArray(data.favourites) ||
          !Array.isArray(data.comparison) ||
          !Array.isArray(data.records) ||
          typeof data.notes !== 'object' ||
          !data.notes
        )
          throw new Error('Invalid storage');
        if (mounted) {
          writable.current = true;
          ref.current = data;
          setState(data);
        }
      })
      .catch(() => {
        if (mounted) setLoadError(true);
      })
      .finally(() => {
        if (mounted) setReady(true);
      });
    return () => {
      mounted = false;
    };
  }, [loadAttempt]);
  const update = (change: (current: State) => State) => {
    const task = queue.current.then(async () => {
      if (!writable.current) throw new Error('Storage could not be loaded');
      const next = change(ref.current);
      await AsyncStorage.setItem(key, JSON.stringify(next));
      ref.current = next;
      setState(next);
    });
    queue.current = task.catch(() => {});
    return task;
  };
  const safe = (change: (current: State) => State) =>
    update(change).catch(error => {
      Alert.alert(
        'Could not save',
        'Please check available storage and try again.',
      );
      throw error;
    });
  return (
    <Context.Provider
      value={{
        ...state,
        ready,
        loadError,
        retryLoad: () => setLoadAttempt(n => n + 1),
        finishOnboarding: () => safe(s => ({ ...s, onboarded: true })),
        toggleFavourite: id =>
          safe(s => ({
            ...s,
            favourites: s.favourites.includes(id)
              ? s.favourites.filter(x => x !== id)
              : [...s.favourites, id],
          })),
        setComparison: ids =>
          safe(s => ({ ...s, comparison: [...new Set(ids)].slice(0, 3) })),
        saveRecord: record =>
          safe(s => ({ ...s, records: [record, ...s.records] })),
        removeRecord: id =>
          safe(s => ({ ...s, records: s.records.filter(r => r.id !== id) })),
        saveNote: (id, note) =>
          safe(s => ({ ...s, notes: { ...s.notes, [id]: note } })),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useApp() {
  const context = useContext(Context);
  if (!context) throw new Error('AppProvider is required');
  return context;
}
