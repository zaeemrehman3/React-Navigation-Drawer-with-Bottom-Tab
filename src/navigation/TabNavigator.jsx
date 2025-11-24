import { View, Text } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeT from '../screens/HomeT';
import AboutT from '../screens/AboutT';
import LoginT from '../screens/LoginT';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
   <Tab.Navigator>

    <Tab.Screen name='Home' component={HomeT} />

    <Tab.Screen name='About' component={AboutT} />

    <Tab.Screen name='Login' component={LoginT} />

   </Tab.Navigator>
  );
};

export default TabNavigator;