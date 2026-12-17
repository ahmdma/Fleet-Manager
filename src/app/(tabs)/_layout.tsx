import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import { colors, typography } from '../../constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 68,
          paddingTop: 7,
          paddingBottom: 8,
          paddingHorizontal: 6,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: {
          fontFamily: typography.semibold,
          fontSize: 9,
        },
        tabBarIconStyle: {
          marginTop: 1,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="home-outline"
              color={focused ? colors.primary : colors.muted}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="dispatch"
        options={{
          title: 'Dispatch',
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="truck-outline"
              color={focused ? colors.primary : colors.muted}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="records"
        options={{
          title: 'Records',
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="clipboard-list-outline"
              color={focused ? colors.primary : colors.muted}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="checkup"
        options={{
          title: 'Checkup',
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons
              name="clipboard-check-outline"
              color={focused ? colors.primary : colors.muted}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
