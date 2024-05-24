import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import Main from './Main'
import CustomDrawer from './CustomDrawer'

const Drawer = createDrawerNavigator()
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator drawerContent={props => <CustomDrawer {...props}/>} screenOptions={{headerShown:false}}>
        <Drawer.Screen name='main' component={Main}/>
     
    </Drawer.Navigator>
  )
}

export default DrawerNavigator

const styles = StyleSheet.create({})