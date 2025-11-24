import { View, Text } from 'react-native';
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from '../navigation/TabNavigator'
import Examples from '../screens/Examples'
import Chats from '../screens/Chats'
import Contacts from '../screens/Contacts'
import Albums from '../screens/Albums'

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
    screenOptions={{
      drawerStyle: {
        backgroundColor : '#e6e6e6',
        width: 240,
      },
      drawerLabelStyle: {
        fontSize: 18,
        color: '#333',
      },
      headerStyle: {
        backgroundColor: '#ae7cf3ff',
      },
      headerTintColor: '#fff',
      headerTitleAlign: 'center',
    }}
    >
        <Drawer.Screen name='Tab' component={TabNavigator} />

        <Drawer.Screen name='Examples' component={Examples} />

        <Drawer.Screen name='Chats' component={Chats} />

        <Drawer.Screen name='Contacts' component={Contacts} />

        <Drawer.Screen name='Albums' component={Albums} />

    </Drawer.Navigator>
  );
};

export default DrawerNavigator;