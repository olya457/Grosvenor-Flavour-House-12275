import { createContext, useContext } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { layoutFor } from '../utils/layout';
export const NavigationInsetContext = createContext(0);
export function useLayout() {
  const { width, height, fontScale } = useWindowDimensions();
  const safeInsets = useSafeAreaInsets();
  const navigationInset = useContext(NavigationInsetContext);
  const insets = { ...safeInsets, left: navigationInset ? 0 : safeInsets.left };
  const sceneWidth = Math.max(0, width - navigationInset);
  return {
    ...layoutFor(sceneWidth, height, fontScale, insets.left, insets.right),
    insets,
    width: sceneWidth,
    height,
    fontScale,
  };
}
