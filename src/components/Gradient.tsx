import React from 'react';
import { StyleSheet, View } from 'react-native';
import NativeGradient from 'react-native-linear-gradient';
type Props = React.ComponentProps<typeof NativeGradient>;
export default function Gradient({ children, style, ...props }: Props) {
  const resolved = StyleSheet.flatten(style);
  return (
    <View style={style}>
      <NativeGradient
        {...props}
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: resolved?.borderRadius,
            borderTopLeftRadius: resolved?.borderTopLeftRadius,
            borderTopRightRadius: resolved?.borderTopRightRadius,
            borderBottomLeftRadius: resolved?.borderBottomLeftRadius,
            borderBottomRightRadius: resolved?.borderBottomRightRadius,
          },
        ]}
      />
      {children}
    </View>
  );
}
