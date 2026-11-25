import React, { createContext, useContext, useEffect, useState } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';
const MotionContext = createContext(false);
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduce, setReduce] = useState(true);
  const [active, setActive] = useState(AppState.currentState === 'active');
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(value => {
        if (mounted) setReduce(value);
      })
      .catch(() => {});
    const motion = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduce,
    );
    const state = AppState.addEventListener('change', value =>
      setActive(value === 'active'),
    );
    return () => {
      mounted = false;
      motion.remove();
      state.remove();
    };
  }, []);
  return React.createElement(
    MotionContext.Provider,
    { value: !reduce && active },
    children,
  );
}
export function useMotion() {
  return useContext(MotionContext);
}
