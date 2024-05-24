import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DrawerNavigator from '../drawer/DrawerNavigator'
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from '../auth/AuthNavigator';
import { RouteName } from '../../constants/RouteName';
import Splash from '../../screens/splash/Splash';
import { ToastContainer } from 'react-toastify';


const RootStack = createStackNavigator();



const RootNavigation = () => {
  return (
    <RootStack.Navigator screenOptions={{headerShown:false}} >
      <RootStack.Screen name={RouteName.Splash} component={Splash}/>
      <RootStack.Screen name={RouteName.Auth} component={AuthNavigator}/>
      <RootStack.Screen name={RouteName.App} component={DrawerNavigator}/>
     

    </RootStack.Navigator>
   
  )
}

export default RootNavigation

const styles = StyleSheet.create({})