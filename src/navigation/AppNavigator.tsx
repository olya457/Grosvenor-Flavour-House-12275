import React from 'react';
import { Pressable, View } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from '../components/Gradient';
import { RootParams, TabParams } from './types';
import { Events, EventDetail } from '../screens/Events';
import { Collection, Favourites } from '../screens/Collection';
import { Compare } from '../screens/Compare';
import { Techniques, GuideDetail } from '../screens/Techniques';
import { Venue, ServiceDetail } from '../screens/Venue';
import { BeerProfile, SnackProfile } from '../screens/Profiles';
import { Activity } from '../screens/Activity';
import { Icon, IconName } from '../components/Icon';
import { colors } from '../theme';
import { LearningLibrary } from '../screens/LearningLibrary';
import { useMotion } from '../hooks/useMotion';
import { NavigationInsetContext, useLayout } from '../hooks/useLayout';
const Stack = createNativeStackNavigator<RootParams>();
const Tab = createBottomTabNavigator<TabParams>();
const icons: Record<string, IconName> = {
  Events: 'calendar',
  Collection: 'beer',
  Compare: 'compare',
  Techniques: 'book',
  Venue: 'pin',
};
function TabBar({
  state,
  navigation,
  rail,
}: BottomTabBarProps & { rail: boolean }) {
  const insets = useSafeAreaInsets();
  const { expanded } = useLayout();
  return (
    <View
      style={
        rail
          ? {
              width: 80 + insets.left,
              paddingLeft: insets.left + 8,
              paddingRight: 8,
              paddingTop: insets.top + 8,
              paddingBottom: Math.max(insets.bottom, 8),
              justifyContent: 'center',
              backgroundColor: colors.background,
            }
          : {
              position: 'absolute',
              bottom: Math.max(insets.bottom, 12),
              left: Math.max(14, insets.left + 8),
              right: Math.max(14, insets.right + 8),
              alignItems: 'center',
            }
      }
    >
      <LinearGradient
        colors={['#244731', '#112e20']}
        style={{
          flexDirection: rail ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          borderWidth: 1,
          borderColor: '#ffffff25',
          borderRadius: 36,
          padding: 8,
          width: '100%',
          maxWidth: rail ? 64 : expanded ? 760 : 620,
          height: rail ? '100%' : 64,
          maxHeight: rail ? 400 : 64,
        }}
      >
        {state.routes.map((route, i) => {
          const selected = state.index === i;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={route.name}
              accessibilityState={{ selected }}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 44,
                minWidth: 44,
              }}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!selected && !event.defaultPrevented)
                  navigation.navigate(route.name);
              }}
              onLongPress={() =>
                navigation.emit({ type: 'tabLongPress', target: route.key })
              }
            >
              <LinearGradient
                colors={
                  selected
                    ? ['#287c4c', '#1c613c']
                    : ['transparent', 'transparent']
                }
                style={{
                  width: 44,
                  height: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 22,
                }}
              >
                <Icon
                  name={icons[route.name]}
                  size={24}
                  color={selected ? '#fff' : colors.muted}
                />
              </LinearGradient>
            </Pressable>
          );
        })}
      </LinearGradient>
    </View>
  );
}
function MainTabs() {
  const { width, height, insets } = useLayout();
  const rail = width > height;
  return (
    <NavigationInsetContext.Provider value={rail ? 80 + insets.left : 0}>
      <Tab.Navigator
        tabBar={props => <TabBar {...props} rail={rail} />}
        screenOptions={{
          headerShown: false,
          tabBarPosition: rail ? 'left' : 'bottom',
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tab.Screen name="Events" component={Events} />
        <Tab.Screen name="Collection" component={Collection} />
        <Tab.Screen name="Compare" component={Compare} />
        <Tab.Screen name="Techniques" component={Techniques} />
        <Tab.Screen name="Venue" component={Venue} />
      </Tab.Navigator>
    </NavigationInsetContext.Provider>
  );
}
export function AppNavigator() {
  const motion = useMotion();
  return (
    <NavigationContainer
      theme={{
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          primary: colors.primary,
          border: colors.border,
        },
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: motion ? 'slide_from_right' : 'none',
        }}
      >
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Event" component={EventDetail} />
        <Stack.Screen name="Beer" component={BeerProfile} />
        <Stack.Screen name="Snack" component={SnackProfile} />
        <Stack.Screen name="Guide" component={GuideDetail} />
        <Stack.Screen name="Service" component={ServiceDetail} />
        <Stack.Screen name="Favourites" component={Favourites} />
        <Stack.Screen name="Activity" component={Activity} />
        <Stack.Screen name="LearningLibrary" component={LearningLibrary} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
