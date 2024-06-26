import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors } from '../../utils/theme'

const HeaderBottom = () => {
  return (
    <View style={styles.colorBlocksContainer}>
        <View style={styles.colorBlockBlack} />
        <View style={styles.colorBlockWhite} />
        <View style={styles.colorBlockGrey} />
      </View>
  )
}

export default HeaderBottom

const styles = StyleSheet.create({
    colorBlocksContainer: {
        flexDirection: 'row', // Arrange children in a row
        height: 4,
      },
      colorBlockBlack: {
        backgroundColor: colors.pri,
        flex: 1,
      },
      colorBlockWhite: {
        backgroundColor: colors.green,
        flex: 1,
      },
      colorBlockGrey: {
        backgroundColor: colors.info,
        flex: 1,
      },
})