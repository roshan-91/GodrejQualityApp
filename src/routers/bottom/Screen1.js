import {StyleSheet, Text, View} from 'react-native'
import React from 'react'

const Screen1 = ({navigation}) => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text
        onPress={() => {
          navigation.openDrawer()
        }}>
        open side bar
      </Text>
    </View>
  )
}

export default Screen1

const styles = StyleSheet.create({})
