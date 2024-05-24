import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import Parent from '../root/RootNavigation'
import Splash from '../../screens/splash/Splash'
const Stack = createStackNavigator()
const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}}>
        <Stack.Screen name='splash' component={Splash}/>
        <Stack.Screen name='parent' component={Parent}/>
        

    </Stack.Navigator>
  )
}

export default AppNavigator

const styles = StyleSheet.create({})