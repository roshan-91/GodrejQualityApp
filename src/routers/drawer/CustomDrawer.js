import {View, Text, SafeAreaView, FlatList, StyleSheet} from 'react-native'
import React from 'react'
import CommonCard from '../../screens/common/CommonCard'
import {colors} from '../../utils/theme'
import PrimaryText from '../../components/UI/PrimaryText'
import {RouteName} from '../../constants/RouteName'
import * as LocalStorage from '../../store/LocalStorage'
import { useDispatch } from 'react-redux'
import { StackActions } from '@react-navigation/native'
import * as SqliteHelper from '../../utils/sqlite.utils'
import { sessionActions } from '../../store/session.store'

const CustomDrawer = ({navigation}) => {
  const dispatch = useDispatch();



  const handleLogout =async ()=>{
   
    dispatch(sessionActions.Logout());

    //  Remove From Local Storage
    const result = await LocalStorage.RemoveData('session');

    //  Clear Sqlite Database
    await SqliteHelper.clearEntireDatabase();
    console.log('Sqlite Database Clear');

    //  Navigate Back To Login
    navigation.dispatch(StackActions.replace(RouteName.Auth));
    
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.root}>
        <PrimaryText isBold isCenter size_18 paddingTop={16}>
          Welcome
        </PrimaryText>
        <PrimaryText isBold isCenter paddingTop={8} isColor={colors.pri}>
          Godrej Quality App
        </PrimaryText>

        <View style={styles.home}>
          <CommonCard
            icon={require('../../assets/Icons/home.png')}
            count={''}
            title={'Home'}
            onClick={() => {
              navigation.closeDrawer()
              navigation.navigate(RouteName.Menu)
            }}
          />
          <CommonCard
            icon={require('../../assets/Icons/user.png')}
            count={''}
            title={'Logout'}
            onClick={() => {
             handleLogout()
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default CustomDrawer

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.app_bg,
  },
  home: {
    width: '100%',
    marginTop: 40,
    height: 70,
    borderTopWidth: 0.8,

    backgroundColor: colors.transparent,

    borderTopColor: colors.grayDark,
    paddingLeft: 12,
  },
})
