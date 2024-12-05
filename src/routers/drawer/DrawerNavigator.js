import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';

import CustomDrawer from './CustomDrawer';
import {RouteName} from '../../constants/RouteName';

import Menu from '../../screens/Menu/Menu';
import Dashboard from '../../screens/Dashboard/Dashboard';
import ChatBotHome from '../../screens/ChatBot/ChatBotHome/ChatBotHome';

const Drawer = createDrawerNavigator();
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{headerShown: false}}
      drawerContent={props => <CustomDrawer {...props} />}>
      <Drawer.Screen
        name={RouteName.DashBoard}
        component={Dashboard}
        options={{headerShown: false}}
      />
      <Drawer.Screen
        name={RouteName.Menu}
        component={Menu}
        options={{headerShown: false}}
      />
      <Drawer.Screen
        name={RouteName.ChatBotHome}
        component={ChatBotHome}
        options={{headerShown: false}}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({});
