import { MotionProvider } from './src/hooks/useMotion';
import React, { useState } from 'react';
import { ActivityIndicator, StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/store/AppStore';
import { AppNavigator } from './src/navigation/AppNavigator';
import { Loader, Onboarding } from './src/screens/Welcome';
import { colors, styles } from './src/theme';
import { Button } from './src/components/ui';
function Content() {
  const [loaded, setLoaded] = useState(false);
  const store = useApp();
  if (!loaded) return <Loader onFinish={() => setLoaded(true)} />;
  if (store.loadError)
    return (
      <View style={[styles.screen, styles.center, { padding: 24, gap: 20 }]}>
        <Text style={styles.h2}>Saved data unavailable</Text>
        <Text style={styles.body}>
          Your saved information could not be loaded. Retry to continue without
          overwriting it.
        </Text>
        <Button title="Retry" onPress={store.retryLoad} />
      </View>
    );
  if (!store.ready)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  return store.onboarded ? <AppNavigator /> : <Onboarding />;
}
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <MotionProvider>
        <AppProvider>
          <Content />
        </AppProvider>
      </MotionProvider>
    </SafeAreaProvider>
  );
}
