import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ExplorerScreen from '../screens/ExplorerScreen';
import AccountScreen from '../screens/AccountSrceen';

const Tab = createBottomTabNavigator();

const MainTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, size, color }) => {
          let iconName;

          if (route.name === 'Explorer') {
            iconName = focused ? 'compass' : 'compass-outline';
          } 
          else if (route.name === 'Account') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },

        tabBarActiveTintColor: '#FFA500',
        tabBarInactiveTintColor: 'gray'
      })}
    >

      <Tab.Screen 
        name="Explorer" 
        component={ExplorerScreen}
      />

      <Tab.Screen 
        name="Account" 
        component={AccountScreen}
      />

    </Tab.Navigator>
  );
};

export default MainTab;