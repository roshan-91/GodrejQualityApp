import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native'
import React, {useCallback, useEffect, useState} from 'react'
import PrimaryText from './PrimaryText'
import {colors, commonStyles} from '../../utils/theme'
import * as SqliteHelper from '../../utils/sqlite.utils'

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

      <PrimaryText isCenter size_12 paddingTop={4} isSemiBold>
        {itemData?.Title}
      </PrimaryText>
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
    padding: 2,
    borderRadius: 4,
    top: -8,
    right: -8,
    width: 28,
  },
})
