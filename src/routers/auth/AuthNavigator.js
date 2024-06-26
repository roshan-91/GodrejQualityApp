import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import Parent from '../root/RootNavigation'
import Splash from '../../screens/splash/Splash'
import { RouteName } from '../../constants/RouteName'
import Login from '../../screens/Login/Login'
import ViewSop from '../../screens/Play Book/ViewSop/ViewSop'


const Stack = createStackNavigator()
const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}}>
    
        <Stack.Screen name={RouteName.Login} component={Login}/>
        <Stack.Screen name={RouteName.ViewSop} component={ViewSop}/>
      

    </Stack.Navigator>
  )
}

export default AuthNavigator

const styles = StyleSheet.create({})