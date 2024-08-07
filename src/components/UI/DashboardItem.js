import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
  ImageBackground,
} from 'react-native'
import React, {useCallback, useEffect, useState} from 'react'
import PrimaryText from './PrimaryText'
import {colors, commonStyles} from '../../utils/theme'
import * as SqliteHelper from '../../utils/sqlite.utils'
import AntDesign from 'react-native-vector-icons/AntDesign';

const DashboardItem = ({
  onPress,
  itemData,
  icon,
  style,
  navigation,
  isDataLoading,
}) => {



 

  return (
   
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, commonStyles.shadowElevation_5, style]}>
      <PrimaryText isCenter isColor={colors.error} size_24 isSemiBold>
        {itemData?.count}
      </PrimaryText>

      <PrimaryText isCenter size_14 paddingTop={4} isBold>
        {itemData?.Title}
      </PrimaryText>
      {/* <View style={styles.count}>
        <PrimaryText size_12>Draft <PrimaryText isSemiBold size_12 isColor={colors.pri}>{itemData.workDoneCount}</PrimaryText></PrimaryText>
      </View> */}
      <View style={styles.arrow}>
      <AntDesign
                  name="arrowright"
                  color={colors.black}
                  size={16}
                />
       
      </View>
    </TouchableOpacity>

  )
}

export default DashboardItem

const styles = StyleSheet.create({
  card: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
   
  },
  img: {
    height: 18,
    width: 18,
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 8,
  },
  count: {
    position: 'absolute',

    backgroundColor: colors.grayLight,
    padding: 4,
    borderRadius: 4,
    bottom:0,
    left: 0,
  
  },
  arrow: {
    position: 'absolute',

  
    padding: 2,
    borderRadius: 4,
    bottom:0,
    right: 0,
  
  },
})
