import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { useLayout } from '../hooks/useLayout';
export function AdaptiveRow({ children }: { children: React.ReactNode }) {
  const { compact } = useLayout();
  return (
    <View
      style={{
        flexDirection: compact ? 'column' : 'row',
        gap: 10,
        alignItems: 'stretch',
      }}
    >
      {React.Children.map(children, child =>
        React.isValidElement<{ style?: StyleProp<ViewStyle> }>(child) &&
        child.type === View
          ? React.cloneElement(child, {
              style: [child.props.style, compact && { flex: 0 }],
            })
          : child,
      )}
    </View>
  );
}
export function ResponsiveGrid({ children }: { children: React.ReactNode }) {
  const { expanded, innerWidth, fontScale } = useLayout();
  const columns = expanded && fontScale <= 1.3 ? 2 : 1;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
      {React.Children.map(children, child => (
        <View style={{ width: (innerWidth - 16 * (columns - 1)) / columns }}>
          {child}
        </View>
      ))}
    </View>
  );
}
