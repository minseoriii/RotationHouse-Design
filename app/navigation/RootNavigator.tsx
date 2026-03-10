import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Feather } from '@expo/vector-icons';

import { MainStackParamList, RootStackParamList } from './types';
import { colors } from '../styles/colors';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import CreateOrJoinScreen from '../screens/CreateOrJoinScreen';
import CreateHomeScreen from '../screens/CreateHomeScreen';
import SelectLayoutScreen from '../screens/SelectLayoutScreen';
import JoinHomeScreen from '../screens/JoinHomeScreen';
import CleanlinessStandardScreen from '../screens/CleanlinessStandardScreen';
import VotingWaitingScreen from '../screens/VotingWaitingScreen';
import ScheduleScreen from '../screens/ScheduleScreen';
import SpaceScreen from '../screens/SpaceScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AddChoreScreen from '../screens/AddChoreScreen';
import SubstituteRequestScreen from '../screens/SubstituteRequestScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<MainStackParamList>();

function MainNavigator() {
  return (
    <MainTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Feather.glyphMap = 'calendar';

          if (route.name === 'Space') {
            iconName = 'home';
          } else if (route.name === 'Notifications') {
            iconName = 'bell';
          } else if (route.name === 'Settings') {
            iconName = 'settings';
          }

          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarStyle: {
          backgroundColor: '#fffaf8',
          borderTopColor: colors.border,
          height: 68,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      })}
    >
      <MainTab.Screen name="Schedule" component={ScheduleScreen} options={{ title: '일정' }} />
      <MainTab.Screen name="Space" component={SpaceScreen} options={{ title: '공간' }} />
      <MainTab.Screen name="Notifications" component={NotificationsScreen} options={{ title: '알림' }} />
      <MainTab.Screen name="Settings" component={SettingsScreen} options={{ title: '설정' }} />
    </MainTab.Navigator>
  );
}

export function RootNavigator() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="CreateOrJoin" component={CreateOrJoinScreen} />
      <RootStack.Screen name="CreateHome" component={CreateHomeScreen} />
      <RootStack.Screen name="SelectLayout" component={SelectLayoutScreen} />
      <RootStack.Screen name="JoinHome" component={JoinHomeScreen} />
      <RootStack.Screen name="CleanlinessStandard" component={CleanlinessStandardScreen} />
      <RootStack.Screen name="VotingWaiting" component={VotingWaitingScreen} />
      <RootStack.Screen name="Main" component={MainNavigator} />
      <RootStack.Screen name="AddChore" component={AddChoreScreen} />
      <RootStack.Screen name="SubstituteRequest" component={SubstituteRequestScreen} />
    </RootStack.Navigator>
  );
}
