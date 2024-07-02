import { StyleSheet, Text, View , TouchableOpacity } from 'react-native'
import React from 'react'
import PrimaryText from './PrimaryText'

const DashboardItem = ({ moduleTitle , count }) => {
  return (
    <View style={styles.card}>
  
          <TouchableOpacity style={styles.subCard}>
            <PrimaryText isSemiBold>{moduleTitle}</PrimaryText>
            <PrimaryText isSemiBold paddingLeft={12}>
              : {count}
            </PrimaryText>
          </TouchableOpacity>
        </View>
  )
}

export default DashboardItem

const styles = StyleSheet.create({
    card: {
        // paddingTop: 12,
      },
      subCard: {
        flexDirection: 'row',
        paddingLeft: 12,
        //  justifyContent:"center",
        alignItems: 'center',
        height: 40,
        borderWidth: 2,
        borderRadius: 4,
        marginTop: 8,}
})