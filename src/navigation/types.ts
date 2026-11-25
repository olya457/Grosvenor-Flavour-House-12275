import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
export type TabParams = {
  Events: undefined;
  Collection: undefined;
  Compare: undefined;
  Techniques: undefined;
  Venue: undefined;
};
export type RootParams = {
  Main: NavigatorScreenParams<TabParams> | undefined;
  Event: { id: string };
  Beer: { id: string };
  Snack: { id: string };
  Guide: { id: string };
  Service: { id: string };
  Favourites: undefined;
  Activity: undefined;
  LearningLibrary: undefined;
};
export type Navigation = NativeStackNavigationProp<RootParams>;
