import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import Parent from '../root/RootNavigation'
import Splash from '../../screens/splash/Splash'
import { RouteName } from '../../constants/RouteName'
import Login from '../../screens/Login/Login'
import ViewSop from '../../screens/Play Book/ViewSop/ViewSop'
import Otp from '../../screens/Login/OTP/Otp'


const Stack = createStackNavigator()
const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}}>
    
        <Stack.Screen name={RouteName.Login} component={Login}/>
        <Stack.Screen name={RouteName.ViewSop} component={ViewSop}/>
        <Stack.Screen name={RouteName.OTP} component={Otp}/>
      

    </Stack.Navigator>
  )
}

export default AuthNavigator

const styles = StyleSheet.create({})