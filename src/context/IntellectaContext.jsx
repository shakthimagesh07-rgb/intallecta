import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LESSONS, TOPICS } from '../data/learningData';

const STATE_KEY = 'intellecta-demo-state-v1';
const ADMIN_KEY = 'intellecta-admin-session-v1';

const initialState = {
  profile: null,
  email: '',
  authenticated: false,
  preferences: { inAppNotifications: true },
  topics: TOPICS,
  lessons: LESSONS,
  progress: {},
  streak: 0,
  streakDate: '',
  anonymousProgress: { completions: 0, scoreTotal: 0, scoreCount: 0 },
};

const IntellectaContext = createContext(null);

function readState() {
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return { ...initialState, preferences: { ...initialState.preferences } };
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') throw new Error('Saved learning data is not valid.');
    return {
      ...initialState,
      ...saved,
      preferences: { ...initialState.preferences, ...saved.preferences },
      topics: Array.isArray(saved.topics) ? saved.topics : TOPICS,
      lessons: Array.isArray(saved.lessons) ? saved.lessons : LESSONS,
      progress: saved.progress && typeof saved.progress === 'object' ? saved.progress : {},
      anonymousProgress: { ...initialState.anonymousProgress, ...saved.anonymousProgress },
    };
  } catch (error) {
    return { ...initialState, preferences: { ...initialState.preferences }, storageError: error.message };
  }
}

export function IntellectaProvider({ children }) {
  const [state, setState] = useState(readState);
  const [adminRole, setAdminRole] = useState(() => {
    try {
      return window.localStorage.getItem(ADMIN_KEY) === JSON.stringify({ role: 'admin' });
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (state.storageError) return;
    try {
      window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (error) {
      setState((current) => ({ ...current, storageError: error.message }));
    }
  }, [state]);

  const actions = useMemo(() => ({
    completeOnboarding(profile, email) {
      setState((current) => ({ ...current, profile, email, authenticated: true, storageError: '' }));
    },
    signIn(email) {
      setState((current) => ({ ...current, authenticated: true, email }));
    },
    signOut() {
      setState((current) => ({ ...current, authenticated: false }));
    },
    toggleNotifications() {
      setState((current) => ({
        ...current,
        preferences: { ...current.preferences, inAppNotifications: !current.preferences.inAppNotifications },
      }));
    },
    saveProfile(profile) {
      setState((current) => ({ ...current, profile }));
    },
    saveTopics(topics) {
      setState((current) => ({ ...current, topics }));
    },
    saveLessons(lessons) {
      setState((current) => ({ ...current, lessons }));
    },
    recordQuiz(lessonId, score, total) {
      setState((current) => {
        const today = new Date().toISOString().slice(0, 10);
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const previous = current.progress[lessonId];
        const progress = {
          ...current.progress,
          [lessonId]: {
            completedAt: today,
            bestScore: Math.max(previous?.bestScore || 0, score),
            total,
          },
        };
        const newCompletion = !previous;
        const streak = current.streakDate === today
          ? current.streak
          : current.streakDate === yesterday ? current.streak + 1 : 1;
        return {
          ...current,
          progress,
          streak,
          streakDate: today,
          anonymousProgress: {
            completions: current.anonymousProgress.completions + (newCompletion ? 1 : 0),
            scoreTotal: current.anonymousProgress.scoreTotal + score,
            scoreCount: current.anonymousProgress.scoreCount + total,
          },
        };
      });
    },
    adminSignIn(email, password) {
      if (email !== 'admin@intellecta.demo' || password !== 'admin123') return false;
      try {
        window.localStorage.setItem(ADMIN_KEY, JSON.stringify({ role: 'admin' }));
        setAdminRole(true);
        return true;
      } catch (error) {
        setState((current) => ({ ...current, storageError: error.message }));
        return false;
      }
    },
    adminSignOut() {
      try {
        window.localStorage.removeItem(ADMIN_KEY);
        setAdminRole(false);
      } catch (error) {
        setState((current) => ({ ...current, storageError: error.message }));
      }
    },
    resetStorage() {
      try {
        window.localStorage.removeItem(STATE_KEY);
        window.localStorage.removeItem(ADMIN_KEY);
        setState({ ...initialState, preferences: { ...initialState.preferences } });
        setAdminRole(false);
      } catch (error) {
        setState((current) => ({ ...current, storageError: error.message }));
      }
    },
  }), []);

  const value = useMemo(() => ({ ...state, adminRole, ...actions }), [state, adminRole, actions]);
  return <IntellectaContext.Provider value={value}>{children}</IntellectaContext.Provider>;
}

export function useIntellecta() {
  const context = useContext(IntellectaContext);
  if (!context) throw new Error('useIntellecta must be used inside IntellectaProvider.');
  return context;
}
