import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';
import InvestorDetailScreen from '../screens/InvestorDetailScreen';
import CommissionsScreen from '../screens/CommissionsScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={BottomTabNavigator} />
      <Stack.Screen name="InvestorDetail" component={InvestorDetailScreen} />
      <Stack.Screen name="Commissions" component={CommissionsScreen} />
    </Stack.Navigator>
  );
}
