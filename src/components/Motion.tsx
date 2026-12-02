import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleProp,
  ViewStyle,
  View,
  StyleSheet,
} from 'react-native';
import { useMotion } from '../hooks/useMotion';
export function Reveal({
  children,
  style,
  active = true,
  identity,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  active?: boolean;
  identity?: string | number;
}) {
  const enabled = useMotion();
  const progress = useRef(new Animated.Value(enabled ? 0 : 1)).current;
  useEffect(() => {
    progress.stopAnimation();
    if (!enabled || !active) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [enabled, active, identity, progress]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [14, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
export function AromaGlow({ active = true }: { active?: boolean }) {
  const enabled = useMotion();
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!enabled || !active) {
      progress.stopAnimation();
      progress.setValue(0);
      return;
    }
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration: 6400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 6400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [enabled, active, progress]);
  return (
    <View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      <Animated.View
        style={{
          position: 'absolute',
          top: -160,
          right: -100,
          width: 380,
          height: 380,
          borderRadius: 200,
          backgroundColor: '#69aa66',
          opacity: progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0.035, 0.085],
          }),
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 34],
              }),
            },
            {
              scale: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.15],
              }),
            },
          ],
        }}
      />
      <Animated.View
        style={{
          position: 'absolute',
          top: 260,
          left: -90,
          width: 180,
          height: 180,
          borderRadius: 100,
          backgroundColor: '#efac47',
          opacity: 0.025,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -40],
              }),
            },
          ],
        }}
      />
    </View>
  );
}
