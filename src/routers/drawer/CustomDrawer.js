import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import React from 'react'
import CommonCard from '../../screens/common/CommonCard'
import {colors} from '../../utils/theme'
import PrimaryText from '../../components/UI/PrimaryText'
import {RouteName} from '../../constants/RouteName'
import * as LocalStorage from '../../store/LocalStorage'
import {useDispatch, useSelector} from 'react-redux'
import {StackActions} from '@react-navigation/native'
import * as SqliteHelper from '../../utils/sqlite.utils'
import {sessionActions} from '../../store/session.store'
import {resetFilterState} from '../../store/filter.store'

const CustomDrawer = ({navigation}) => {
  const dispatch = useDispatch()
  const SessionData = useSelector(state => state.Session)
  console.log(SessionData)

  const handleLogout = async () => {
    dispatch(resetFilterState())
    dispatch(sessionActions.Logout())

    //  Remove From Local Storage
    await LocalStorage.clearAsyncStorage()

    //  Clear Sqlite Database
    await SqliteHelper.clearEntireDatabase()
    console.log('Sqlite Database Clear')

    //  Navigate Back To Login
    navigation.dispatch(StackActions.replace(RouteName.Auth))
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.root}>
        <TouchableOpacity
          style={styles.main}
          onPress={() => {
            navigation.closeDrawer()
            navigation.navigate(RouteName.Profile)
          }}>
          <View>
            <Image
              source={require('../../assets/images/profile.png')}
              style={styles.img}
            />
          </View>
          <PrimaryText isBold paddingTop={8} isColor={colors.black}>
            {SessionData.UserName}
          </PrimaryText>
          <PrimaryText paddingTop={4} isSemiBold isColor={colors.pri}>
            {SessionData.LastLogOn}
          </PrimaryText>
          <PrimaryText size_12 isSemiBold isColor={colors.grayDark}>
            View Profile
          </PrimaryText>
        </TouchableOpacity>

        <View style={styles.home}>
          <CommonCard
            icon={require('../../assets/images/homed.png')}
            count={''}
            title={'Home'}
            onClick={() => {
              navigation.closeDrawer()
              navigation.navigate(RouteName.Menu)
            }}
          />
          <CommonCard
            icon={require('../../assets/images/me.png')}
            count={''}
            title={'Dashboard'}
            onClick={() => {
              navigation.closeDrawer()
              navigation.navigate(RouteName.DashBoard)
            }}
          />
          <CommonCard
            icon={require('../../assets/images/map.png')}
            count={''}
            title={'Tower Location'}
            onClick={() => {
              navigation.closeDrawer()
              navigation.navigate(RouteName.Map)
            }}
          />

          <CommonCard
            icon={require('../../assets/images/shutdown.png')}
            count={''}
            title={'Logout'}
            onClick={() => {
              handleLogout()
            }}
          />
        </View>

        <View style={styles.bottomContainer}>
          <PrimaryText isSemiBold isColor={colors.pri}>
            V2.1.4
          </PrimaryText>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default CustomDrawer

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  main: {
    paddingTop: 32,
    paddingLeft: 24,
  },
  home: {
    width: '100%',
    marginTop: 32,
    height: 70,
    borderTopWidth: 0.8,

    backgroundColor: colors.transparent,

    borderTopColor: colors.grayDark,
    paddingLeft: 12,
  },
  img: {width: 68, height: 68, borderRadius: 40},
  bottomContainer: {
    position: 'absolute',
    bottom: 8,
    left: 16,
  },
})
