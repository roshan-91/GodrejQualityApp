import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import GlobalStyle from '../../constants/GlobalStyle'
import PrimaryText from './PrimaryText'

const SingleDropDown = ({value, label}) => {
  return (
    <View
    style={{
      borderBottomWidth: 2,
      borderBottomColor: GlobalStyle.Colors.LightGrey,
    }}
  >
    <PrimaryText
      isBold
      paddingLeft={8}
      isColor={GlobalStyle.Colors.DarkGrey}
      isExtraBold
    >
     {label}
    </PrimaryText>
    <PrimaryText
      paddingBottom={8}
      isBold
      isSizeMedium
      paddingTop={6}
      paddingLeft={8}
    >
      {value}
    </PrimaryText>
  </View>
  )
}

export default SingleDropDown

const styles = StyleSheet.create({})