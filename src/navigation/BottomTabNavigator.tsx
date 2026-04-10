import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontFamily, BorderRadius, Spacing } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import InvestorsScreen from '../screens/InvestorsScreen';
import EarningsScreen from '../screens/EarningsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

type IconName = keyof typeof Ionicons.glyphMap;

interface TabIconProps {
  focused: boolean;
  color: string;
  activeIcon: IconName;
  inactiveIcon: IconName;
  label: string;
}

function TabItem({ focused, color, activeIcon, inactiveIcon, label }: TabIconProps) {
  return (
    <View style={[styles.tabItem, focused && styles.tabItemActive]}>
      <Ionicons
        name={focused ? activeIcon : inactiveIcon}
        size={20}
        color={focused ? Colors.tabBarActive : Colors.tabBarInactive}
      />
      <Text
        style={[
          styles.tabLabel,
          { color: focused ? Colors.tabBarActive : Colors.tabBarInactive },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export default function BottomTabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.tabBarActive,
        tabBarInactiveTintColor: Colors.tabBarInactive,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: Colors.tabBarBg,
          borderTopColor: Colors.tabBarBorder,
          borderTopWidth: 1,
          height: 64 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 12,
          paddingHorizontal: 8,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <TabItem
              focused={focused}
              color={color}
              activeIcon="home"
              inactiveIcon="home-outline"
              label="HOME"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Investors"
        component={InvestorsScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <TabItem
              focused={focused}
              color={color}
              activeIcon="people"
              inactiveIcon="people-outline"
              label="INVESTORS"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Earnings"
        component={EarningsScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <TabItem
              focused={focused}
              color={color}
              activeIcon="wallet"
              inactiveIcon="wallet-outline"
              label="EARNINGS"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <TabItem
              focused={focused}
              color={color}
              activeIcon="person"
              inactiveIcon="person-outline"
              label="PROFILE"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf:'center',
    borderRadius: BorderRadius.md,
    gap: 4,
    minWidth: 75,
    minHeight:60
  },
  tabItemActive: {
    backgroundColor: Colors.tabBarActiveBg,
    borderRadius: BorderRadius.lg,
  },
  tabLabel: {
    fontSize: 9,
    fontFamily: FontFamily.bold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});
