import React from 'react'
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Text,
  Platform,
} from 'react-native'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import Ionicons from 'react-native-vector-icons/Ionicons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

import {useNavigation} from '@react-navigation/native'

import GlobalStyle from '../../constants/GlobalStyle'
import {colors, commonStyles} from '../../utils/theme'
import PrimaryText from './PrimaryText'
import {RouteName} from '../../constants/RouteName'

const Header = ({title, refreshBtn = false , onTapRefresh}) => {
  const navigation = useNavigation()
  const handleBack = () => {
    navigation.goBack()
  }

  return (
    <View style={[styles.root, commonStyles.shadowElevation_5]}>
      <TouchableOpacity
        onPress={() => handleBack()}
        style={{flexDirection: 'row', alignItems: 'center'}}>
        <TouchableOpacity
          style={{paddingLeft: 12}}
          onPress={() => handleBack()}>
          <Ionicons name='chevron-back' size={20} color={colors.black} />
        </TouchableOpacity>
        <PrimaryText
          isBold
          style={{
            fontSize: 14,

            marginLeft: 20,
          }}>
          {title}
        </PrimaryText>
      </TouchableOpacity>
      {refreshBtn && (
        <TouchableOpacity style={styles.refreshCard} onPress={onTapRefresh}>
          <MaterialIcons name='refresh' size={22} color={colors.black} />
        </TouchableOpacity>
      )}
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  root: {
    // width: "90%",
    backgroundColor: colors.lightPink,
    height: Platform.OS ? 52 : 52,
    justifyContent: 'space-between',
    marginBottom: 2,
    marginTop: Platform.OS ? 12 : 0,
    flexDirection: 'row',
    borderRadius: 12,
    marginTop: 12,
    marginHorizontal: 12,
  },
  IconCont: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 20,
  },
  refreshCard:{
    alignItems:"center",
    justifyContent:"center",
    marginRight:16
  }
})
